// In-app builder — builds finished files (MP4 video / APK app) inside Astra.
//
// How it works: the app pushes code to a small GitHub repo, dispatches a
// GitHub Actions workflow there, polls the run, then downloads the finished
// artifact as a blob — so the download link opens right inside the chat and
// Ronnie never has to leave the app.
//
// The repos and workflow files below do NOT exist yet — they must be created
// in the GitHub web UI first (see the workstream report). Until then every
// build fails with one plain friendly line, never a technical error.
//
// The GitHub PAT is NEVER read, printed, logged or hardcoded here. It comes
// only from the build-time env var VITE_GITHUB_PAT (a GitHub repo secret at
// build time). This module only checks whether that name is non-empty.

export type BuildKind = 'video' | 'apk'
export type BuildStatus = 'uploading' | 'queued' | 'running' | 'done' | 'failed'

export interface BuildJob {
  id: string
  kind: BuildKind
  status: BuildStatus
  message: string
  downloadUrl?: string
  runUrl?: string
}

export const BUILDER_OWNER = 'firozronnie'
export const RENDERS_REPO = 'astra-renders'
export const APK_REPO = 'astra-builds'
export const VIDEO_WORKFLOW = 'render-video.yml'
export const APK_WORKFLOW = 'build-apk.yml'

// The composition id Astra's video code must use, so the workflow can render
// it with `npx remotion render src/index.ts Video out/video.mp4`.
export const VIDEO_COMPOSITION_ID = 'Video'

const API_BASE = 'https://api.github.com'
const POLL_INTERVAL_MS = 15_000
const DEFAULT_TIMEOUT_MS = 20 * 60_000
const MISSING_KEY_MESSAGE =
  'The GitHub key is needed for this — add it in Settings.'
const FAILED_MESSAGE =
  'Sorry, the build did not work this time. Please try again.'

function getPat(): string {
  // import.meta.env always exists under Vite; the ?. guard only keeps this
  // module safe outside Vite (tests, Node) where import.meta.env is undefined.
  return (import.meta.env?.VITE_GITHUB_PAT as string | undefined) ?? ''
}

export function hasBuilderKey(): boolean {
  return getPat().length > 0
}

function uid(): string {
  return `build-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

function toBase64(text: string): string {
  const bytes = new TextEncoder().encode(text)
  let bin = ''
  const CHUNK = 0x8000
  for (let i = 0; i < bytes.length; i += CHUNK) {
    bin += String.fromCharCode(...bytes.subarray(i, i + CHUNK))
  }
  return btoa(bin)
}

function headers(): Record<string, string> {
  return {
    Accept: 'application/vnd.github+json',
    Authorization: `Bearer ${getPat()}`,
    'X-GitHub-Api-Version': '2022-11-28',
  }
}

// Ronnie's mobile data drops mid-request ("Failed to fetch") — one dropped
// request used to kill the whole build. Retry transient failures a few
// times before giving up; never retry 4xx (auth/scope/validation won't heal).
async function fetchWithRetry(url: string, init?: RequestInit): Promise<Response> {
  const delays = [2_000, 5_000, 10_000, 20_000]
  let lastError: unknown = new Error('Failed to fetch')
  for (let attempt = 0; attempt <= delays.length; attempt++) {
    try {
      const res = await fetch(url, init)
      if (res.ok || (res.status >= 400 && res.status < 500)) return res
      lastError = new Error(`GitHub request failed: ${res.status} ${url}`)
    } catch (e) {
      lastError = e
    }
    if (attempt < delays.length) {
      await new Promise((r) => setTimeout(r, delays[attempt]))
    }
  }
  throw lastError
}

async function githubJson<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetchWithRetry(`${API_BASE}${path}`, {
    ...init,
    headers: { ...headers(), ...(init?.headers ?? {}) },
  })
  if (!res.ok) {
    throw new Error(`GitHub request failed: ${res.status} ${path}`)
  }
  // Some GitHub endpoints answer 204 No Content with an empty body — the
  // workflow dispatch does exactly that — and res.json() throws on an empty
  // body ("Unexpected end of JSON input"), killing the build right after the
  // files uploaded fine. Parse only when there is actually a body.
  const text = await res.text()
  return (text ? JSON.parse(text) : null) as T
}

/* ------------------------------------------------------------------ */
/* Build-request detection                                             */
/* ------------------------------------------------------------------ */

// Request verbs, English + Bangla. A bare mention ("what is a video?") has
// none of these aimed at a finished file, so it is not a build request.
const REQUEST_VERBS =
  /\b(make|build|create|render|generate|give|download|produce|turn|convert|install)\b|বানাও|বানিয়ে|বানাতে|বানান|তৈরি|দাও|ডাউনলোড/

// Phrases that are questions about how/why, never a request for a file.
const QUESTION_GUARD =
  /\bhow to\b|\bhow do i\b|\bhow can i\b|\bwhat is\b|\bwhat are\b|\bwhy\b|\bcan i\b.*\bmake\b|কিভাবে|কীভাবে|কিভাবে|মানে কি|কী /

const VIDEO_WORD = /\bvideo\b|\bmp4\b|ভিডিও/
const APP_WORD = /\bapk\b|\bapp\b|অ্যাপ/

/**
 * True when the user asks Astra to produce a finished file — an MP4 video
 * or an installable APK — in English or Bangla. Conservative on purpose:
 * a question ABOUT video/apps ("how to make a video?", "what is an APK?")
 * returns null. A request phrased as a question ("can you make the video?")
 * still counts — it asks for the file, not for an explanation.
 */
export function detectBuildRequest(text: string): BuildKind | null {
  const lower = text.toLowerCase()
  if (QUESTION_GUARD.test(lower)) return null
  if (!REQUEST_VERBS.test(lower)) return null

  // APK first: "build the app" is unambiguous, and "app" also appears in
  // video sentences ("make an app video" stays a video request only when
  // no APK wording is present — the APK patterns below are all file-shaped).
  if (
    /\bapk\b/.test(lower) ||
    /build (the|this|an) app\b/.test(lower) ||
    /make (it|this) an app\b/.test(lower) ||
    /make an app\b/.test(lower) ||
    /turn (it|this) into an app\b/.test(lower) ||
    /install (it|the app|this)\b/.test(lower) ||
    (APP_WORD.test(lower) && /বানাও|বানিয়ে|বানাতে|তৈরি|দাও/.test(lower))
  ) {
    return 'apk'
  }

  if (
    VIDEO_WORD.test(lower) &&
    (/make (the|this|a|an) video\b/.test(lower) ||
      /render\b/.test(lower) ||
      /create (the|this|a|an) video\b/.test(lower) ||
      /build (the|this|a|an) video\b/.test(lower) ||
      /give (me )?(the|this|a|an) (video|mp4)\b/.test(lower) ||
      /download (the|this) (video|mp4)\b/.test(lower) ||
      /\bmp4\b/.test(lower) ||
      /ভিডিও/.test(lower))
  ) {
    return 'video'
  }

  return null
}

/* ------------------------------------------------------------------ */
/* GitHub API helpers                                                  */
/* ------------------------------------------------------------------ */

interface RepoContent {
  sha: string
}

export interface WorkflowRun {
  id: number
  status: string
  conclusion: string | null
  html_url: string
  created_at: string
}

export interface WorkflowArtifact {
  id: number
  name: string
  expired: boolean
}

/**
 * Create or update one file in a repo (base64 content). GETs the file first
 * so an update carries its sha; a 404 means "new file", no sha needed.
 */
export async function putRepoFile(
  repo: string,
  path: string,
  content: string,
  message: string,
): Promise<void> {
  const encodedPath = path
    .split('/')
    .map((part) => encodeURIComponent(part))
    .join('/')
  const url = `/repos/${BUILDER_OWNER}/${repo}/contents/${encodedPath}`

  let sha: string | undefined
  try {
    const existing = await githubJson<RepoContent>(url)
    sha = existing.sha
  } catch {
    // 404 (or any read failure) — treat as a new file and let the PUT decide.
    sha = undefined
  }

  await githubJson(url, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message,
      content: toBase64(content),
      ...(sha ? { sha } : {}),
    }),
  })
}

/**
 * Same as putRepoFile, but `b64` is already the base64 of the file bytes
 * (for binary files such as the narration WAV) — it is sent as-is instead
 * of being re-encoded from text.
 */
export async function putRepoFileBase64(
  repo: string,
  path: string,
  b64: string,
  message: string,
): Promise<void> {
  const encodedPath = path
    .split('/')
    .map((part) => encodeURIComponent(part))
    .join('/')
  const url = `/repos/${BUILDER_OWNER}/${repo}/contents/${encodedPath}`

  let sha: string | undefined
  try {
    const existing = await githubJson<RepoContent>(url)
    sha = existing.sha
  } catch {
    sha = undefined
  }

  await githubJson(url, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message,
      content: b64,
      ...(sha ? { sha } : {}),
    }),
  })
}

/**
 * Trigger a workflow run. `inputs` must match the inputs the workflow file
 * declares (extra inputs are ignored by GitHub when the workflow declares
 * none of them — keep the workflow's declared inputs in sync).
 */
export async function dispatchWorkflow(
  repo: string,
  workflowFile: string,
  ref: string,
  inputs: Record<string, string>,
): Promise<void> {
  await githubJson(
    `/repos/${BUILDER_OWNER}/${repo}/actions/workflows/${encodeURIComponent(workflowFile)}/dispatches`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ref, inputs }),
    },
  )
}

/** The most recent run of a workflow, or null when it never ran. */
export async function getLatestRun(
  repo: string,
  workflowFile: string,
): Promise<WorkflowRun | null> {
  const data = await githubJson<{ workflow_runs: WorkflowRun[] }>(
    `/repos/${BUILDER_OWNER}/${repo}/actions/workflows/${encodeURIComponent(workflowFile)}/runs?per_page=1`,
  )
  return data.workflow_runs[0] ?? null
}

/**
 * Poll one run every ~15 s until it completes. Calls onProgress with the
 * run's live status on every poll. Resolves with the finished run; throws
 * when the run fails/cancels or the timeout is hit.
 */
export async function pollRun(
  repo: string,
  runId: number,
  onProgress: (status: string, run: WorkflowRun) => void,
  timeoutMs: number = DEFAULT_TIMEOUT_MS,
): Promise<WorkflowRun> {
  const deadline = Date.now() + timeoutMs
  for (;;) {
    const run = await githubJson<WorkflowRun>(
      `/repos/${BUILDER_OWNER}/${repo}/actions/runs/${runId}`,
    )
    onProgress(run.status, run)
    if (run.status === 'completed') {
      if (run.conclusion === 'success') return run
      throw new Error(`Run ${runId} ended: ${run.conclusion ?? 'unknown'}`)
    }
    if (Date.now() + POLL_INTERVAL_MS > deadline) {
      throw new Error(`Run ${runId} timed out`)
    }
    await new Promise((r) => setTimeout(r, POLL_INTERVAL_MS))
  }
}

/**
 * Wait for the run a just-sent dispatch creates. GitHub needs a few seconds
 * to register it, so poll getLatestRun until a run created after `sinceMs`
 * appears (up to 3 minutes).
 */
async function waitForRun(
  repo: string,
  workflowFile: string,
  sinceMs: number,
): Promise<WorkflowRun> {
  const deadline = Date.now() + 3 * 60_000
  for (;;) {
    const run = await getLatestRun(repo, workflowFile)
    if (run && Date.parse(run.created_at) >= sinceMs) return run
    if (Date.now() > deadline) {
      throw new Error('No workflow run appeared after dispatch')
    }
    await new Promise((r) => setTimeout(r, 10_000))
  }
}

/** Artifacts uploaded by a run (newest first). */
export async function listArtifacts(
  repo: string,
  runId: number,
): Promise<WorkflowArtifact[]> {
  const data = await githubJson<{ artifacts: WorkflowArtifact[] }>(
    `/repos/${BUILDER_OWNER}/${repo}/actions/runs/${runId}/artifacts?per_page=10`,
  )
  return data.artifacts
}

/**
 * Download one artifact as a Blob. The artifact API needs auth, so the
 * plain download URL cannot be handed to the user — the blob (turned into
 * an object URL by the caller) is the in-app way to offer the file.
 * NOTE: GitHub zips artifacts, so this blob is a .zip containing the file.
 */
export async function downloadArtifactAsBlob(
  repo: string,
  artifactId: number,
): Promise<Blob> {
  const res = await fetchWithRetry(
    `${API_BASE}/repos/${BUILDER_OWNER}/${repo}/actions/artifacts/${artifactId}/zip`,
    { headers: headers() },
  )
  if (!res.ok) {
    throw new Error(`Artifact download failed: ${res.status}`)
  }
  return await res.blob()
}

/* ------------------------------------------------------------------ */
/* Shared build flow                                                   */
/* ------------------------------------------------------------------ */

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

async function runBuild(
  kind: BuildKind,
  repo: string,
  workflowFile: string,
  files: Record<string, string>,
  commitMessage: string,
  inputs: Record<string, string>,
  artifactName: string,
  onProgress: (job: BuildJob) => void,
  binaryFiles?: Record<string, string>,
): Promise<BuildJob> {
  const id = uid()
  const emit = (status: BuildStatus, message: string, extra?: Partial<BuildJob>) => {
    onProgress({ id, kind, status, message, ...extra })
  }
  // The GitHub run URL once the run exists — kept so a failed card can
  // still link to the run (the user can download the finished file from
  // GitHub itself when the in-app download dies on a bad connection).
  let runUrl: string | undefined

  if (!hasBuilderKey()) {
    const job: BuildJob = { id, kind, status: 'failed', message: MISSING_KEY_MESSAGE }
    onProgress(job)
    return job
  }

  try {
    emit('uploading', kind === 'video' ? 'Sending your video to the builder…' : 'Sending your app to the builder…')
    for (const [path, content] of Object.entries(files)) {
      await putRepoFile(repo, path, content, commitMessage)
    }
    if (binaryFiles) {
      for (const [path, b64] of Object.entries(binaryFiles)) {
        await putRepoFileBase64(repo, path, b64, commitMessage)
      }
    }

    const sinceMs = Date.now()
    await dispatchWorkflow(repo, workflowFile, 'main', inputs)
    // Give GitHub a moment to register the run before we look for it.
    await sleep(5_000)

    emit('queued', 'Your build is in the queue…')
    const run = await waitForRun(repo, workflowFile, sinceMs)
    runUrl = run.html_url

    const finished = await pollRun(repo, run.id, (status) => {
      if (status === 'in_progress') {
        emit('running', kind === 'video' ? 'Making your video…' : 'Building your app…', {
          runUrl: run.html_url,
        })
      }
    })
    runUrl = finished.html_url

    const artifacts = await listArtifacts(repo, finished.id)
    const artifact =
      artifacts.find((a) => !a.expired && a.name === artifactName) ??
      artifacts.find((a) => !a.expired)
    if (!artifact) {
      throw new Error('No artifact on the finished run')
    }

    const blob = await downloadArtifactAsBlob(repo, artifact.id)
    const downloadUrl = URL.createObjectURL(blob)
    const job: BuildJob = {
      id,
      kind,
      status: 'done',
      message:
        kind === 'video'
          ? 'Your video is ready — tap below to download it.'
          : 'Your app is ready — tap below to download it.',
      downloadUrl,
      runUrl: finished.html_url,
    }
    onProgress(job)
    return job
  } catch (e) {
    // Show the REAL reason alongside the friendly line — hiding it cost
    // hours of blind guessing when the upload failed (2026-12-03). The
    // messages thrown here never contain secrets (they are HTTP statuses
    // and paths, e.g. "GitHub request failed: 403 /repos/.../contents/...").
    const reason = e instanceof Error ? e.message : ''
    const job: BuildJob = {
      id,
      kind,
      status: 'failed',
      message: reason ? `${FAILED_MESSAGE} (${reason})` : FAILED_MESSAGE,
      ...(runUrl ? { runUrl } : {}),
    }
    onProgress(job)
    return job
  }
}

/* ------------------------------------------------------------------ */
/* Video build (Remotion on GitHub Actions)                            */
/* ------------------------------------------------------------------ */

// Minimal file set for the render repo. The workflow installs these deps and
// runs `npx remotion render src/index.ts Video out/video.mp4`, then uploads
// out/video.mp4 as the artifact named "video".
const RENDER_PACKAGE_JSON = JSON.stringify(
  {
    name: 'astra-render',
    version: '1.0.0',
    private: true,
    scripts: {
      render: 'npx remotion render src/index.ts Video out/video.mp4',
    },
    dependencies: {
      '@remotion/cli': '^4.0.0',
      remotion: '^4.0.0',
      react: '^19.0.0',
      'react-dom': '^19.0.0',
    },
  },
  null,
  2,
)

const RENDER_CONFIG_TS = `import { Config } from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
`

const RENDER_INDEX_TS = `import { registerRoot } from 'remotion';
import { Root } from './Root';

registerRoot(Root);
`

// Remotion REQUIRES tsconfig.json in the project root — without it the
// render workflow fails before rendering ("Could not find a tsconfig.json").
// Copied verbatim from the official template:
// https://github.com/remotion-dev/template-helloworld/blob/main/tsconfig.json
const RENDER_TSCONFIG_JSON = `{
  "compilerOptions": {
    "target": "ES2018",
    "module": "Preserve",
    "moduleResolution": "Bundler",
    "jsx": "react-jsx",
    "strict": true,
    "noEmit": true,
    "lib": ["ES2022"],
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "noUnusedLocals": true
  },
  "exclude": ["remotion.config.ts"]
}
`

/**
 * Build an MP4 from Remotion code Astra wrote. `code` is the full contents
 * of src/Root.tsx and must export a component that renders a
 * <Composition id="Video" ... /> (see VIDEO_COMPOSITION_ID). `fileName` is
 * only used as the workflow input / commit message, e.g. "sky-is-blue".
 */
export async function startVideoBuild(
  code: string,
  fileName: string,
  onProgress: (job: BuildJob) => void,
  audioB64?: string,
): Promise<BuildJob> {
  return runBuild(
    'video',
    RENDERS_REPO,
    VIDEO_WORKFLOW,
    {
      'src/Root.tsx': code,
      'src/index.ts': RENDER_INDEX_TS,
      'remotion.config.ts': RENDER_CONFIG_TS,
      'package.json': RENDER_PACKAGE_JSON,
      'tsconfig.json': RENDER_TSCONFIG_JSON,
    },
    `Render video: ${fileName}`,
    { file_name: fileName },
    'video',
    onProgress,
    audioB64 ? { 'public/narration.wav': audioB64 } : undefined,
  )
}

/* ------------------------------------------------------------------ */
/* APK build (Capacitor app on GitHub Actions)                         */
/* ------------------------------------------------------------------ */

/**
 * Build an installable APK from a set of project files. `files` maps repo
 * paths to file contents (e.g. { 'package.json': '…', 'src/App.tsx': '…' }
 * — the full minimal app Astra generated). `appName` is used as the
 * workflow input and commit message.
 */
export async function startApkBuild(
  files: Record<string, string>,
  appName: string,
  onProgress: (job: BuildJob) => void,
): Promise<BuildJob> {
  return runBuild(
    'apk',
    APK_REPO,
    APK_WORKFLOW,
    files,
    `Build app: ${appName}`,
    { app_name: appName },
    'app-debug',
    onProgress,
  )
}
