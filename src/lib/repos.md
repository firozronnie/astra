# অ্যাপের রিপো/টুলের লিস্ট (Ronnie-র APK/অ্যাপ বানানোর জন্য)

**নিয়ম:** Ronnie যখনই নতুন রিপো দিবে, এখানে যোগ করবো আর তাকে মোট সংখ্যাটা জানাবো।
**বর্তমান মোট: ১২১টা** (৮টা ভিডিও + ১২টা গেম + ৩টা কোডিং + ৭টা রেফারেন্স + ৬টা ভিডিও স্কিল + ১টা Blender স্কিল + ৪টা হোস্টিং + ২টা মাল্টি-এজেন্ট + ৫টা নতুন স্কিল + ১টা AI মডেল প্ল্যাটফর্ম + ৫টা মোশন ডিজাইন স্ট্যাক + ১টা এজেন্ট রিসার্চ + ২টা AI অ্যাপ রেফারেন্স + ১টা ভিডিও স্কিল + ১টা ফ্রি-টিয়ার রেফারেন্স + ৬টা এজেন্ট ফ্রেমওয়ার্ক + ৬টা ভয়েস + ৮টা কোড/বিল্ড + ৭টা ভিডিও রেন্ডার + ৬টা 2D/3D + ৬টা সোশ্যাল + ৪টা ইনকাম + ৮টা মেমরি/লোকাল LLM + ৭টা ভবিষ্যৎ গ্যাপ-ফিলার + ৪টা ছবি/মোবাইল-ওয়েব স্কিল/নোটিফিকেশন) + ৭টা API (YouTube Data API, Meta Graph API, Pollinations, GitHub Models, OpenRouter ফ্রি, Groq ফ্রি, Cerebras ফ্রি)

## ভিডিও অ্যাপের ৮টা (ভিডিও ১ থেকে — Qureshi Technologi)
1. **FFmpeg** — ভিডিও কাটা, রিসাইজ, কনভার্ট করা (ভিডিও এডিটিংয়ের ভিত্তি)
2. **HyperFrames** — HTML থেকে সরাসরি ভিডিও বানানো
3. **Remotion** — কোড (React/JavaScript) দিয়া অ্যানিমেটেড ভিডিও বানানো
4. **Remotion Skills** — Muse-এর জন্য ভিডিও বানানোর স্কিল প্যাকেজ
5. **GSAP** — মসৃণ, প্রফেশনাল অ্যানিমেশন
6. **Piper** — ফ্রি টেক্সট-টু-স্পিচ, মানুষের মতো ভয়েস
7. **faster-whisper** — ভয়েস থেকে টেক্সট (সাবটাইটেল/ক্যাপশন, অটো-ক্যাপশন)
8. **auto-editor** — অটোমেটিক ভিডিও এডিটিং

## আরো যোগ করা রিপো
9. **awesome-gamedev-agent-skills** — `gamedev-skills/awesome-gamedev-agent-skills` (GitHub) — AI এজেন্টের জন্য ৭৯টা গেম-ডেভ স্কিল + রাউটার। ১২টা ইঞ্জিন: Godot (১৬), Unity (৯), Roblox (৮), Unreal (৬), Phaser/PixiJS/three.js (৬), আরো Ebitengine, Bevy, Defold, LÖVE, pygame। ফ্রি, Apache-2.0, ~১২.৫k স্টার, ১.৩M ইন্সটল। ইন্সটল: `npx skills add gamedev-skills/awesome-gamedev-agent-skills` (Node.js 22.20+ লাগবে)। **নোট: এটা গেম বানানোর জন্য, ভিডিওর জন্য না।** নিজে গেম বানায়ে দেয় না — এজেন্টকে কোড লেখার আগে জ্ঞান দেয়।

## গেম বানানোর ১০টা (রিল ২ থেকে — ArmanLareb, 2026-12-02)
**সংশোধন:** এগুলা প্রথমে ভিডিও অ্যাপের জন্য "লাগবে না" বলা হইছিল — ভুল ছিল। অ্যাপটা শুধু ভিডিওর না, এটা একটা **AI চ্যাট অ্যাপ** যেটা দিয়া কোড লেখা, অ্যাপ বানানো, গেম বানানো — সব করা যাবে। গেম বানাইতে 3D লাগবেই। তাই ১০টাই কাজে লাগবে (গেম বানানোর অংশে)।
10. **GameFactory-3A** — `OpenDCAI/GameFactory-3A` (GitHub) — কয়েক লাইন কোড থেকে 3D মডেল বানানো; UE5/Blender/Unity/Godot/three.js। ফ্রি, Apache-2.0, ~১.৩k স্টার। **ধরা:** মডেল বানাইতে পেইড ক্লাউড (Meshy/Tripo) লাগে, নয়তো GPU দিয়া লোকাল মডেল (TRELLIS.2, Hunyuan3D) লাগে।
11. **Unity-MCP** — `IvanMurzak/Unity-MCP` (GitHub) — AI এজেন্ট Unity-র ভেতরে গেম বানায়, টেস্ট করে, ডিবাগ করে। ফ্রি, Apache-2.0, ~৪.৭k স্টার। **ধরা:** Unity চালু থাকতে হবে (PC/ক্লাউডে), আর AI এজেন্ট লাগবে।
12. **Godot AI** — `hi-godot/godot-ai` (GitHub) — Claude Code/Codex/Cursor-কে লাইভ Godot এডিটরের সাথে জোড়া দেয়; ৪৬টা টুল, ১২০+ অপারেশন। ফ্রি, MIT, ~৩.২k স্টার। **ধরা:** Godot চালু থাকতে হবে (PC/ক্লাউডে)। Godot নিজে ফ্রি।
13. **Unreal MCP** — `qiqt/unreal-mcp` (GitHub) — Unreal Engine-কে AI দিয়া চালানো (MCP)। ফ্রি, MIT, মাত্র ৩ স্টার, খুব নতুন (সেপ্টেম্বর ২০২৬), Experimental। **ধরা:** Unreal Engine চালু থাকতে হবে (PC/ক্লাউডে)।
14. **Terrain3D** — `TokisanGames/Terrain3D` (GitHub) — Godot 4-এর জন্য 3D মাটি/পাহাড়/টেরেইন বানানো। ফ্রি, MIT, ~৫k স্টার। গেমের দুনিয়া বানাইতে লাগবে।
15. **Jolt Physics** — `jrouwe/JoltPhysics` (GitHub) — 3D গেমের ফিজিক্স (জিনিস পড়া, ধাক্কা খাওয়া, সংঘর্ষ)। ফ্রি, MIT, ~১২.৫k স্টার। Horizon Forbidden West আর Death Stranding 2-এ ইউজ হইছে।
16. **Ozz Animation** — `guillaumeblanc/ozz-animation` (GitHub) — 3D ক্যারেক্টারের কঙ্কাল অ্যানিমেশন (হাড়, রিগ, ব্লেন্ডিং)। ফ্রি, MIT, ~৩.১k স্টার। C++ লাইব্রেরি।
17. **Recast Navigation** — `recastnavigation/recastnavigation` (GitHub) — গেমে NPC/শত্রুর রাস্তা খোঁজা (navmesh, পাথফাইন্ডিং)। ফ্রি, Zlib, ~৮.৩k স্টার।
18. **Meshoptimizer** — `zeux/meshoptimizer` (GitHub) — 3D মেশ ছোট আর ফাস্ট করা (GPU-তে ভালো চলে)। ফ্রি, MIT, ~৮.৭k স্টার। সাইট: https://meshoptimizer.org/

## AI কোডিং এজেন্টের স্কিল (Superpowers)
19. **Superpowers** — `obra/superpowers` (GitHub) — AI কোডিং এজেন্টের জন্য ১৫টা স্কিল + পুরা সফটওয়্যার বানানোর নিয়ম (methodology)। এজেন্ট কোড লেখার আগে ভাববে (brainstorming), প্ল্যান লিখবে (writing-plans), টেস্ট লিখে তারপর কোড লিখবে (TDD), নিজের কাজ নিজে রিভিউ করবে (code review), কাজ ভাগ করে সাব-এজেন্ট দিয়া করাবে (subagent-driven-development)। ফ্রি, MIT, ~৩৩০k স্টার, ~২৮k ফর্ক — GitHub-এর সবচাইতে জনপ্রিয় স্কিল রেপোগুলার একটা। **কোনো API/চাবি/পেইড সার্ভিস লাগে না** — স্কিলগুলা শুধু Markdown ফাইল। **ধরা:** স্কিলগুলা শুধু নির্দেশনা — AI মডেল ভালো হইতে হবে, নইলে মানবে না। আর শুরুতে bootstrap (using-superpowers) লোড করতে হয় — ওটা ছাড়া স্কিলগুলা কাজ করে না। আমাদের AI চ্যাট অ্যাপের জন্য খুব কাজে লাগবে — এটাই AI-কে ঠিক মতো কোড/অ্যাপ/গেম বানাইতে শেখায়।

## রেফারেন্স / জ্ঞান (GitHub টপ ১০ থেকে, 2026-12-02)
**এগুলা টুল না, জ্ঞান — AI-কে ভালো বানাইতে শেখায়।**
20. **build-your-own-x** — `codecrafters-io/build-your-own-x` (GitHub) — Redis, Git, Docker-এর মতো আসল টেকনোলজি নিজে হাতে বানানো শেখায়। ফ্রি, ~৫৬৬k স্টার (GitHub-এর ১ নম্বর রেপো)। AI এটা পড়ে শিখবে আসল সিস্টেম ভেতরে কীভাবে কাজ করে — তাহলে ও ভালো অ্যাপ বানাইতে পারবে।
21. **awesome** — `sindresorhus/awesome` (GitHub) — সব বিষয়ের সেরা রিসোর্স/টুলের লিস্টের লিস্ট। ফ্রি, ~৫৪৪k স্টার। AI কোনো কাজের জন্য সেরা লাইব্রেরি/টুল খুঁজতে এটা ইউজ করবে।
22. **public-apis** — `public-apis/public-apis` (GitHub) — ফ্রি API-এর লিস্ট (কোন API ফ্রি, কী লাগে, সব লেখা)। ফ্রি, MIT, ~৫০২k স্টার। AI অ্যাপ বানানোর সময় এখান থেকে ফ্রি API খুঁজে ইউজ করবে (আবহাওয়া, খবর, ইত্যাদি)।
23. **rea** — `morluto/rea` (GitHub) — AI এজেন্ট দিয়া যেকোনো অ্যাপ/সফটওয়্যার রিভার্স ইঞ্জিনিয়ার করা (অ্যাপটা কী করে, ভেতরে কী আছে, বের করা)। ফ্রি, MIT, TypeScript, ~৪৮২k স্টার। **ব্যবহার:** কোনো অ্যাপ/ওয়েবসাইটের লিঙ্ক দিলে AI ওইটা কীভাবে কাজ করে বুঝবে, তারপর ওইরকম নিজের অ্যাপ বানাবে। **ধরা:** অন্যের অ্যাপ হুবহু কপি করা যাবে না (চুরি) — বুঝে নিজের মতো বানাইতে হবে।
24. **system-design-primer** — `donnemartin/system-design-primer` (GitHub) — বড় সিস্টেম কীভাবে ডিজাইন করতে হয় (Facebook/YouTube-এর মতো)। ফ্রি, ~৩৮০k স্টার। AI বড় অ্যাপ বানানোর সময় এটা থেকে শিখবে কীভাবে ঠিক মতো সাজাইতে হয়।

**টপ ১০ থেকে বাদ দেওয়া (অ্যাপের কাজে লাগবে না):** freeCodeCamp (কোডিং কোর্স — মানুষের শেখার জন্য, AI-এর না), free-programming-books (ফ্রি বইয়ের লিস্ট — মানুষের জন্য), openclaw (আলাদা AI এজেন্ট অ্যাপ — আমাদের অ্যাপের ভেতরে বসানোর জিনিস না, তবে AI এজেন্ট কীভাবে বানায় তার রেফারেন্স হিসাবে ভালো), developer-roadmap (শেখার রোডম্যাপ — মানুষের জন্য), coding-interview-university (ইন্টারভিউ প্রস্তুতি — মানুষের জন্য)।

## GitHub টপ ২০ থেকে আরো ৪টা (2026-12-02)
**নোট: স্টার সংখ্যা all-time (চিরকালের) — স্টার কখনো রিসেট হয় না, তাই আগের টপ ১০-ও all-time-ই ছিল। এখানে ১১-২০ নম্বর থেকে যেগুলা কাজে লাগবে, সেগুলা নেওয়া হইছে।**
25. **awesome-selfhosted** — `awesome-selfhosted/awesome-selfhosted` (GitHub) — নিজের সার্ভারে চালানোর মতো সফটওয়্যারের লিস্ট (ডাটাবেস, ফাইল সার্ভার, চ্যাট সার্ভার, ইত্যাদি)। ফ্রি, ~৩৪১k স্টার। AI অ্যাপ বানানোর সময় এখান থেকে সেলফ-হোস্টেড টুল খুঁজে নিবে।
26. **awesome-python** — `vinta/awesome-python` (GitHub) — Python-এর সেরা লাইব্রেরি/ফ্রেমওয়ার্কের লিস্ট। ফ্রি, ~৩৩৮k স্টার। AI Python-এ কোড লেখার সময় এখান থেকে সেরা লাইব্রেরি খুঁজে নিবে।
27. **mattpocock/skills** — `mattpocock/skills` (GitHub) — AI এজেন্টের জন্য আসল ইঞ্জিনিয়ারিং স্কিল (grill-me, TDD, diagnosing-bugs, code review, architecture)। ফ্রি, MIT, ~৩৩৫k স্টার। Superpowers-এর মতোই — AI-কে ঠিক মতো ইঞ্জিনিয়ারিং শেখায়। Gemini CLI-তেও চলে।
28. **ECC** — `affaan-m/ECC` (GitHub) — AI কোডিং এজেন্টের পুরা সিস্টেম: ৩২৮টা স্কিল, ৭২টা এজেন্ট, মেমরি, সিকিউরিটি স্ক্যান (AgentShield), প্ল্যান → টেস্ট → কোড → রিভিউ → ভেরিফাই। ফ্রি, MIT, ~৩১২k স্টার। **ধরা:** Pro ভার্সন ($19/মাস) শুধু প্রাইভেট রেপোর GitHub App-এর জন্য — আসল কোড (core) পুরা ফ্রি। Superpowers-এর চাইতে অনেক বড়।

## ভিডিও এডিটিং স্কিল (modernaicoder রিল "Turn Claude into a Video Editor" থেকে, 2026-12-02)
**Ronnie ২০২৬-১২-০২-এ বলছে ৬টা যোগ করো (yt-dlp বাদ)।**
29. **ffmpeg-skill** — `kajisho5/ffmpeg-skill` (GitHub) — AI এজেন্টের জন্য ৪২টা FFmpeg টুল + MCP সার্ভার (Claude Code/Cursor/Codex) — কাটা, ক্যাপশন, চুপচাপ অংশ কাটা, রিফ্রেম, লাউডনেস। ফ্রি, MIT, ~১৩.৪k স্টার। **"No cloud, no API keys"** — পুরা অফলাইন। রিলের সবচেয়ে কাজের জিনিস।
30. **ghost-editor** — `kurbaitaev/ghost-editor` (GitHub) — **নোট: রিলে বানান ভুল (`kurbaitev`) — আসল owner `kurbaitaev`।** Claude Code স্কিল: কাঁচা talking-head ভিডিও দিলে রেডি 1080×1920 রিল বানায়ে দেয় — ১৯টা স্টাইল, word-timed ক্যাপশন, B-roll, SFX; HyperFrames দিয়া রেন্ডার করে। ফ্রি, MIT, ~১k স্টার। আসল টুলগুলা (ffmpeg, Whisper, OpenCV, HyperFrames) সব ফ্রি/লোকাল — পেইড API লাগে না। **ধরা:** আসলে Mac + Claude Code-এর জন্য বানানো।
31. **claude-shorts** — `AgriciDaniel/claude-shorts` (GitHub) — লম্বা ভিডিও থেকে ভাইরাল ভার্টিকাল Shorts বানানো; faster-whisper ট্রান্সক্রিপশন, সেগমেন্ট স্কোরিং, Remotion অ্যানিমেটেড ক্যাপশন। ফ্রি, MIT, ~৬৫৯ স্টার। সব টুল ফ্রি/লোকাল — পেইড API লাগে না।
32. **threejs-skills** — `CloudAI-X/threejs-skills` (GitHub) — Three.js 3D ওয়েব ডেভেলপমেন্টের স্কিল প্যাক (Claude Code-এর জন্য)। ফ্রি, MIT, ~৪.৬k স্টার। API লাগে না। অ্যাপের গেম বানানোর অংশে কাজে লাগবে।
33. **motion-skills** — `iart-ai/motion-skills` (GitHub) — ৫৬টা মোশন-গ্রাফিক্স স্কিল, ১৯টা প্যাক (TikTok/Reels, explainer, WebGL, Manim, GSAP, Remotion, Three.js)। ফ্রি, MIT, ~২.৫k স্টার। স্কিল ফাইল ফ্রি — পেইড API লাগে না (পেইড iArt ক্লাউড সার্ভিস অপশনাল)।
34. **motion-graphics** — `Barty-Bart/motion-graphics` (GitHub) — ৬টা মোশন-গ্রাফিক্স স্কিল: কথার সাথে B-roll, অবজেক্ট আলাদা করা, ৩টা explainer স্টাইল, সাউন্ড এফেক্ট। ফ্রি, MIT, ~১.৬k স্টার। API লাগে না। ৩৩ নম্বরের সাথে মিলে ভিডিও এডিটিং শেখায়।

**এই রিল থেকে বাদ দেওয়া:** yt-dlp (`yt-dlp/yt-dlp`) — YouTube ভিডিও ডাউনলোডার, ফ্রি, API লাগে না, ~২১২k স্টার। Ronnie ২০২৬-১২-০২-এ বলছে বাদ দাও — আমরা YouTube ভিডিও ডাউনলোড করার অ্যাপ বানাইতেছি না। openai/whisper (faster-whisper আগেই আছে, ডুপ্লিকেট), ychoi-kr/claude-ffmpeg-skill (২৯ নম্বরের ডুপ্লিকেট), Impertio-Studio/Three.js-Claude-Skill-Package (৩২ নম্বরের ডুপ্লিকেট), mattypark/Motion-graphics-skill (ডুপ্লিকেট, লাইসেন্স নাই), LPengYang/MotionClone (রিসার্চ মডেল, GPU লাগে, ফোনে চলবে না), zhuyansen/awesome-claude-video-skills (শুধু লিস্ট, টুল না)।

## Blender স্কিল (2026-12-02)
35. **blender-skills** — `arjun988/blender-skills` (GitHub) — AI এজেন্টের জন্য ৯৪টা Blender স্কিল (মডেলিং, লাইটিং, ক্যামেরা, রেন্ডারিং, রিগিং, Unity/Unreal/Godot-এ এক্সপোর্ট, গেম-জেনার ডিরেকশন)। ফ্রি, MIT, ~৫.৬k স্টার। API লাগে না। Ronnie ২০২৬-১২-০২-এ বলছে যোগ করো — Blender দিয়া 3D সিনের ডিটেইল ভালো হয়, যেভাবে বলবে ওইরকম ডিটেইলড রেজাল্ট চাই। **ধরা:** স্কিল ফাইল শুধু জ্ঞান — Blender ফোনে চলে না; স্কিল থেকে লেখা কোড GitHub Actions-এ (ফ্রি) চালাইয়া রেন্ডার নিতে হবে।

## ফ্রি হোস্টিং (2026-12-02)
**Ronnie-র প্রশ্নের উত্তর: হ্যাঁ — এগুলা ট্রায়াল না, চিরকালের ফ্রি প্ল্যান। ২ দিন, ১০ দিন, ১ মাস — যতদিন খুশি ফ্রিতে চলবে (সীমা সময়ের না, ব্যবহারের: ব্যান্ডউইথ/বিল্ড/স্টোরেজ)। তাই ২০২৬-১২-০২-এ ৪টাই যোগ করা হইছে।**
36. **actions-gh-pages** — `peaceiris/actions-gh-pages` (GitHub) — GitHub Pages-এ ওয়েবসাইট ডিপ্লয় করা। ফ্রি, MIT, ~৫.৪k স্টার। অটোমেটিক `GITHUB_TOKEN` ইউজ করে — নতুন চাবি লাগে না। Ronnie-র GitHub (firozronnie) দিয়েই হবে; সাইট লাইভ হবে `firozronnie.github.io/<repo>`-তে।
37. **wrangler-action** — `cloudflare/wrangler-action` (GitHub) — Cloudflare Pages-এ ডিপ্লয় করা (অফিশিয়াল)। ফ্রি, Apache-2.0, ~২k স্টার। ফ্রি Cloudflare API টোকেন + অ্যাকাউন্ট ID একবার GitHub secret হিসাবে বসাইতে হয়। Cloudflare Pages-এর ব্যান্ডউইথ আনলিমিটেড; সাইট লাইভ হবে `<project>.pages.dev`-এ।
38. **action-hosting-deploy** — `FirebaseExtended/action-hosting-deploy` (GitHub) — Firebase Hosting-এ ডিপ্লয় করা (অফিশিয়াল)। ফ্রি, Apache-2.0, ~৮১৫ স্টার। ফ্রি service-account JSON একবার GitHub secret হিসাবে বসাইতে হয়। প্রতিটা টেস্টের আলাদা শেয়ার করা যায় এমন লিঙ্ক পাওয়া যায় (preview channel); সাইট লাইভ হবে `<project>.web.app`-এ।
39. **cloudflare/skills** — `cloudflare/skills` (GitHub) — AI-কে Cloudflare-এর `cf` CLI শেখায় (AI এজেন্টের জন্য বানানো CLI, ৩,০০০+ অপারেশন)। ফ্রি, Apache-2.0, ~৩.৫k স্টার। ফ্রি API টোকেন লাগে। **ধরা:** এখনো beta, আর বিল্ড এনভায়রনমেন্টে Node 22+ লাগে (GitHub Actions-এ আছে)।

**হোস্টিং থেকে বাদ দেওয়া:** Netlify (ফ্রি, কিন্তু মাসে ৩০০ ক্রেডিট = ~২০টা ডিপ্লয় — টেস্ট-ফিক্স-রিডিপ্লয়ে কম পড়বে), Vercel (ফ্রি Hobby ভালো, কিন্তু সাইনআপে ফোন ভেরিফিকেশন OTP Ronnie-র নম্বরে আসে না — আটকা), Railway (মাসে $১ ক্রেডিট — কিছুই না), Firebase Studio (মৃত — সাইনআপ বন্ধ ২২ জুন ২০২৬, শাটডাউন ২২ মার্চ ২০২৭)। **সীমা:** স্ট্যাটিক ওয়েবসাইট/গেম ফ্রিতে চিরকাল চলবে; ব্যাকএন্ড (সার্ভার/ডাটাবেস) ফ্রিতে জেগে থাকে না — Render/Railway ফ্রি ব্যাকএন্ড ১৫ মিনিট পরে ঘুমায় যায়, Firebase Spark-এ Cloud Functions নাই।

## গেম ইঞ্জিন + গল্প (ArmanLareb রিলের ১০টা থেকে, 2026-12-02)
**Ronnie ২০২৬-১২-০২-এ বলছে ২টাই যোগ করো।**
40. **Bevy** — `bevyengine/bevy` (GitHub) — Rust-এ বানানো আধুনিক গেম ইঞ্জিন। ফ্রি, MIT/Apache-2.0 ডুয়াল, ~৪৯k স্টার। Godot/Blender-এর মতো প্রোগ্রাম না — এটা একটা **লাইব্রেরি**: AI-এর গেম কোড এটাকে Cargo dependency হিসাবে নেয়, আর WASM-এ কম্পাইল হইয়া ব্রাউজারে চলে — GitHub Actions-এ ফ্রি বিল্ড করা যাবে। **ধরা:** Rust-শুধু, এখনো 1.0-এর আগে (প্রতি ~৩ মাসে API ভাঙে), কোড-ফার্স্ট, ভিজুয়াল এডিটর নাই।
41. **Ink** — `inkle/ink` (GitHub) — গেমের গল্প আর ডায়ালগ লেখার স্ক্রিপ্টিং ভাষা (inkle-র)। ফ্রি, MIT, ~৫.১k স্টার। AI `.ink` ফাইল লেখে; ওয়েব গেমে inkjs রানটাইম দিয়া চলে। Ronnie-র গল্পের শক্তির সাথে মিলে — লিস্টে গল্প/ডায়ালগ স্ক্রিপ্টিংয়ের আর কিছু ছিল না, এই ফাঁকটা পূরণ করে।

**এই ১০টা থেকে বাদ দেওয়া:** Godot Engine (ডেস্কটপ প্রোগ্রাম; #৯/#১২-তে Godot জ্ঞান আগেই আছে), Blender (ডেস্কটপ প্রোগ্রাম; #৩৫-এ Blender স্কিল আছে), Aseprite (রিলের "ফ্রি" ভুল — আসলে $১৯.৯৯, EULA অনুযায়ী শুধু নিজের জন্য কম্পাইল করা যায়), Kenney Game Assets (অ্যাসেট প্যাক, কোড না — তবে ফ্রি CC0, AI গেম বানানোর সময় kenney.nl থেকে ইউজ করতে পারবে), SoLoud (C++-শুধু, আমাদের টার্গেটে লাগে না), Mirror Networking (Unity-শুধু, লাইভ সার্ভার লাগে), Nakama (সার্ভার ২৪/৭ চালু রাখতে হয়; ক্লাউড ~$৬০০/মাস), Tiled (ডেস্কটপ প্রোগ্রাম)।

## মাল্টি-এজেন্ট (2026-12-02)
**Ronnie ২০২৬-১২-০২-এ বলছে যোগ করো — একসাথে ২-৩টা কাজ দিলে এজেন্টরা ব্যাকগ্রাউন্ডে আলাদা আলাদা কাজ করবে।**
42. **Google ADK** — `google/adk-python` (GitHub) — Google-এর অফিশিয়াল এজেন্ট ফ্রেমওয়ার্ক, Gemini-র জন্য বানানো। ফ্রি, Apache-2.0, ~২২.৫k স্টার। ভেতরে `ParallelAgent` আছে — কয়েকটা সাব-এজেন্ট একসাথে আলাদা আলাদা কাজ করে; সাথে `SequentialAgent`, `LoopAgent`। ফ্রেমওয়ার্ক ফ্রি; Gemini API চাবি লাগে (AI Studio থেকে ফ্রি)। GitHub Actions-এ (Python) চলে।
43. **Deep Agents** — `langchain-ai/deepagents` (GitHub) — LangChain-এর রেডি মাল্টি-এজেন্ট সিস্টেম। ফ্রি, MIT, ~৩১k স্টার। লিড এজেন্ট কাজ ভাগ করে, সাব-এজেন্টরা আলাদা ফাইলে রেজাল্ট জমায় (ভার্চুয়াল ফাইলসিস্টেম), শেষে একটা রিপোর্ট আসে। Gemini-তেও চলে (langchain-google-genai দিয়া)। **ধরা:** এজেন্টরা ফোনে চলে না, ক্লাউডে চলে; ৩টা এজেন্ট একসাথে মানে API খরচ ~৩ গুণ — ফ্রি লিমিট তাড়াতাড়ি শেষ হবে।

**মাল্টি-এজেন্ট থেকে বাদ দেওয়া:** LangGraph (Deep Agents-এর ভেতরেই আছে), CrewAI (ADK + Deep Agents + ECC-র ডুপ্লিকেট), OpenAI Agents SDK (OpenAI-কেন্দ্রিক, ADK-ই Gemini-র জন্য সেরা), Claude Agent SDK (পেইড Claude চাবি লাগে), MetaGPT (প্রায় বন্ধ), AutoGen (মেইনটেন্যান্স মোডে), AG2 (ছোট ডুপ্লিকেট), Microsoft Agent Framework (ADK-ই Gemini-র জন্য সেরা), adk-js (adk-python-ই যথেষ্ট)।

**Rakesh Mahanti পোস্টের ৯টা থেকে বাদ দেওয়া (2026-12-02 — সবগুলা বাদ, মোট ৪৩-ই থাকলো):** VoiceStudio (`debpalash/VoiceStudio`) — ডেস্কটপ অ্যাপ, PC/GPU লাগে, ডিফল্ট ভয়েস মডেল CC-BY-NC (বাণিজ্যিক না), Piper/faster-whisper আগেই আছে; OpenSEO (`every-app/open-seo`) — DataForSEO চাবি লাগে, মিনিমাম $৫০ টপ-আপ, API নিয়মে পড়ে না; Cap (`CapSoftware/Cap`) — ডেস্কটপ রেকর্ডার + সেলফ-হোস্ট সার্ভার, কমার্শিয়াল ইউজে পেইড লাইসেন্স; OpenWhispr (`OpenWhispr/openwhispr`) — ডেস্কটপ Electron অ্যাপ, ট্রান্সক্রিপশন আগেই আছে; Cal.com (`calcom/cal.com`) — আসল প্রোডাক্ট এপ্রিল ২০২৬-এ ক্লোজড-সোর্স হইয়া গেছে, শিডিউলিং সার্ভার; Chatwoot (`chatwoot/chatwoot`) — কাস্টমার সাপোর্ট সার্ভার, সেলফ-হোস্ট লাগে; Open Generative AI (`Anil-matcha/Open-Generative-AI`) — আগেই বাদ দেওয়া (MuAPI চাবি লাগে); OpenProject (`opf/openproject`) — সেলফ-হোস্ট প্রজেক্ট ম্যানেজমেন্ট সার্ভার; AppFlowy (`AppFlowy-IO/AppFlowy`) — আলাদা নোটস/ওয়ার্কস্পেস অ্যাপ, কম্পোনেন্ট না। পোস্টের "সেইম রেজাল্ট, জিরো কস্ট" কথাটা কয়েকটায় ভুল — ভেতরে পেইড চাবি/লাইসেন্স লুকানো আছে।

**টপ ২০ থেকে বাদ দেওয়া (১১-২০ নম্বর):** practical-tutorials/project-based-learning (প্রজেক্ট টিউটোরিয়াল — মানুষের শেখার জন্য), deepseek-ai/deepseek-harness (আলাদা এজেন্ট রানটাইম, ডেভেলপার প্রিভিউ, API চাবি লাগে — অ্যাপের ভেতরে বসানোর জিনিস না), 996icu/996.ICU (৯৯৬ কাজের সংস্কৃতি নিয়া প্রতিবাদ — টুল না), NousResearch/hermes-agent (আলাদা AI এজেন্ট রানটাইম — তবে ওর self-learning লুপের আইডিয়াটা ভালো), trimstray/the-book-of-secret-knowledge (IT/সিকিউরিটি টুলের বই — অ্যাপের কাজে লাগবে না)।

**বাদ দেওয়া:** Scenario Agent Skills (`scenario-labs/skills`) — স্কিল ফাইল ফ্রি আর ইন্সটল করা যায়, কিন্তু API ছাড়া কিছু বানাইতে পারে না; API পাইতে Starter $15/মাস লাগে, ফ্রি প্ল্যানে API নাই। Ronnie-র নিয়ম: API ছাড়া না চললে যোগ করার দরকার নাই।

**বাদ দেওয়া:** Open Generative AI (`Anil-matcha/Open-Generative-AI`, আগের নাম Open-Higgsfield-AI) — Higgsfield-এর ফ্রি ওপেন-সোর্স বিকল্প, ৩৭,২৭৯ স্টার, MIT। কিন্তু এটা একটা তৈরি স্টুডিও অ্যাপ, আমাদের AI চ্যাট অ্যাপের ভেতরে বসানোর স্কিল/রেপো না; আর ভিডিও বানাইতে পেইড MuAPI চাবি লাগে (API ছাড়া চলে না) — Ronnie-র API নিয়মে পড়ে না। ফ্রি লোকাল রুটে GPU-ওয়ালা PC লাগে, যেটা Ronnie-র নাই। Ronnie ২০২৬-১২-০২-এ বলছে বাদ দাও, মোট ২৮-ই থাকবে।

## নতুন স্কিল (রিল থেকে, 2026-12-02)
**Ronnie ২০২৬-১২-০২-এ বলছে: ভালো লাগলে অ্যাড করো, বাকিগুলা কাজে না লাগলে বাদ। ৫টা অ্যাড করা হইছে; বাকি ৭টা যাচাই করে বাদ দেওয়া হইছে (নিচে কারণ সহ)।**
44. **Karpathy Claude Code Guidelines** — `multica-ai/andrej-karpathy-skills` (GitHub) — Andrej Karpathy-র পর্যবেক্ষণ থেকে বানানো একটাই ৬৫ লাইনের `CLAUDE.md` ফাইল — ৪টা নিয়ম (কোড লেখার আগে ভাবো, সহজ রাখো, ছোট ছোট বদলাও, লক্ষ্য ধরে কাজ করো)। ফ্রি, MIT, ~২২৯k স্টার। **কোনো API/চাবি লাগে না** — শুধু টেক্সট ফাইল। অ্যাপের সিস্টেম প্রম্পটে বসাইলে AI ভালো, সহজ, ঠিকঠাক কোড লিখবে।
45. **Anthropic Skills** — `anthropics/skills` (GitHub) — Anthropic-এর অফিশিয়াল Agent Skills — ১৯টা স্কিল (frontend-design, skill-creator, mcp-builder, webapp-testing, docx/pptx/xlsx/pdf সহ)। ফ্রি, Apache-2.0, ~১৭০-২০০k স্টার। **কোনো API/চাবি লাগে না।** frontend-design (UI যাতে AI-বানানো না দেখায়), skill-creator (নিজের স্কিল লেখা শেখায়), webapp-testing — অ্যাপ বানানোর কাজে সরাসরি লাগবে। #২৭ (mattpocock/skills) থেকে আলাদা — এটা অফিশিয়াল।
46. **OpenMontage** — `calesthio/OpenMontage` (GitHub) — ওপেন-সোর্স এজেন্টিক ভিডিও প্রোডাকশন সিস্টেম — ১২টা পাইপলাইন (explainer, talking head, trailer, animation, podcast, documentary), ৫০০-৭০০+ স্কিল/জ্ঞান ফাইল। ফ্রি, AGPL-3.0, ~৮১-৮৪k স্টার। **আসল ফ্রি রুট আছে** — ফ্রি স্টক ফুটেজ + ওপেন আর্কাইভ দিয়া চাবি ছাড়াই আসল ভিডিও বানানো যায় (AI মোশন ক্লিপ চাইলে fal.ai-তে ~$০.১৫-১.৫০/ক্লিপ লাগে — অপশনাল)। ভিডিও বানানো অ্যাপের ৩টা কাজের একটা — সরাসরি কাজে লাগবে। **ধরা:** AGPL-3.0 লাইসেন্স, ভারী সিস্টেম (Python 3.10+, FFmpeg, Node.js) — ফোনে না, কম্পিউটার/ক্লাউডে চালাইতে হবে।
47. **Graphify** — `Graphify-Labs/graphify` (GitHub) — কোডবেস (কোড, ডক, SQL, কনফিগ, PDF) থেকে খোঁজা যায় এমন নলেজ গ্রাফ বানানো — `graph.html`, `GRAPH_REPORT.md`, `graph.json`। ফ্রি, Apache-2.0, ~১৫৫k স্টার। **কোডের গ্রাফ লোকালেই বানায় (tree-sitter AST) — কোনো LLM/চাবি লাগে না**, কিছুই বাইরে যায় না। শুধু ডক/PDF/ছবির সেমান্টিক অংশে LLM লাগে (অপশনাল)। বড় কোডবেস বুঝতে অ্যাপের কাজে লাগবে — প্রতিটা ফাইল আবার পড়তে হবে না, টোকেন বাঁচবে।
48. **UI UX Pro Max** — `nextlevelbuilder/ui-ux-pro-max-skill` (GitHub) — AI কোডিং অ্যাসিস্ট্যান্টের জন্য ডিজাইন স্কিল — ~৭৯টা UI স্টাইল, ১৯২টা কালার প্যালেট, ৭৪টা ফন্ট জোড়া, ~১১৯টা UX গাইডলাইন, ১০৫টা আইকন, ১৭টা GSAP প্রিসেট — সব লোকাল ডাটাবেস। ফ্রি, MIT, ~১৫৬k স্টার। **কোর ডিজাইন গাইডেন্সে কোনো চাবি লাগে না** (লোগো/আইকন বানাইতে Gemini/MuAPI অপশনাল, পেইড)। অ্যাপের UI যাতে জেনেরিক AI-লুক না হয়, সেটা ঠিক করবে। #৪৫-এর frontend-design-এর সাথে মিলে।

## AI মডেল প্ল্যাটফর্ম (2026-12-02)
**Ronnie ২০২৬-১২-০২-এ বলছে রাখো।**
49. **Hugging Face** — `huggingface.co` — AI মডেলের প্ল্যাটফর্ম (মডেলের GitHub-এর মতো)। হাজার হাজার ফ্রি AI মডেল (লেখা, ছবি, ভয়েস), ফ্রি Inference API, Spaces-এ ফ্রি ওয়েব অ্যাপ হোস্টিং। ফ্রি অ্যাকাউন্টে কার্ড লাগে না — শুধু ইমেইল। অ্যাপে Gemini-র পাশাপাশি ব্যাকআপ মডেল হিসাবে HF-র ফ্রি মডেল রাখা যাবে। **ধরা:** ফ্রি API-তে রেট লিমিট (আনলিমিটেড না), Spaces ফ্রি টিয়ার ব্যবহার না করলে ঘুমায় যায়, মডেল শেয়ার্ড হার্ডওয়্যারে চলে (ধীর হইতে পারে)।

## মোশন ডিজাইন স্টুডিও স্ট্যাক (techpetrek রিল থেকে, 2026-12-02)
**Ronnie ২০২৬-১২-০২-এ বলছে ৫টা যোগ করো। রিলের ১৬টা টুলের মধ্যে ৬টা আগেই লিস্টে আছে (FFmpeg #১, Remotion #৩, GSAP #৫, faster-whisper #৭, Three.js #৩২, Blender #৩৫)। ReportLab বাদ — শুধু PDF বানায়, GitHub-এ নাই। Numba, SciPy, Pedalboard, pyloudnorm বাদ — নিশ অডিও/গণিতের সহায়ক, এখন দরকার নাই।**
50. **Puppeteer** — `puppeteer/puppeteer` (GitHub) — headless Chrome দিয়া ওয়েব পেজ ফ্রেম ধরে ধরে রেন্ডার করা (HTML → ভিডিও ফ্রেম)। ফ্রি, Apache-2.0, ~৯২-৯৬k স্টার। HyperFrames-এর (#২) মতো HTML থেকে ভিডিও বানানোর কাজে লাগবে — ব্রাউজারে পেজ খুলে প্রতিটা ফ্রেমের স্ক্রিনশট নিয়া ভিডিও বানানো যায়। **ধরা:** Chrome/Chromium লাগে, ফোনে না — GitHub Actions-এ (ক্লাউডে) চালাইতে হবে।
51. **OpenCV** — `opencv/opencv` (GitHub) — কম্পিউটার ভিশন লাইব্রেরি — ছবি/ভিডিও প্রসেসিং, ভাঙা ফ্রেম ধরা, কালার/কোয়ালিটি চেক। ফ্রি, Apache-2.0, ~৯১k স্টার। ভিডিওর প্রতিটা ফ্রেম চেক করার কাজে লাগবে — আগে হাতে ফ্রেম চেক করতে হইতো, এটা দিয়া অটোমেটিক করা যাবে।
52. **Pillow** — `python-pillow/Pillow` (GitHub) — Python-এ ছবি প্রসেসিং (রিসাইজ, ক্রপ, কালার, টেক্সট বসানো)। ফ্রি, MIT, ~১৪k স্টার। থাম্বনেইল বানানো, ছবিতে টেক্সট বসানো, কন্টাক্ট শিট — এইসব কাজে লাগবে।
53. **Tone.js** — `Tonejs/Tone.js` (GitHub) — ব্রাউজারে মিউজিক/SFX বানানোর লাইব্রেরি (সিন্থ, স্যাম্পলার, ইফেক্ট)। ফ্রি, MIT, ~১৫k স্টার। ভিডিওর ব্যাকগ্রাউন্ড মিউজিক/SFX বানানোর কাজে লাগবে — কোড দিয়া সাউন্ড বানানো যায়।
54. **NumPy** — `numpy/numpy` (GitHub) — Python-এ সংখ্যার গণিতের ভিত্তি — ভিডিওর প্রতিটা ফ্রেম আসলে সংখ্যার অ্যারে। ফ্রি, BSD, ~৩৩k স্টার। OpenCV, Pillow, faster-whisper — সবকিছুর নিচে NumPy থাকে। ভিডিও/অডিওর গণিতের কাজে লাগবে।

## এজেন্ট রিসার্চ (2026-12-02)
**Ronnie ২০২৬-১২-০২-এ বলছে রাখো।**
55. **Agent-Reach** — `Panniantong/Agent-Reach` (GitHub) — AI এজেন্টকে ইন্টারনেট দেখার চোখ দেয় — একটা CLI দিয়া Twitter/X, Reddit, YouTube, GitHub, LinkedIn, Bilibili, XiaoHongShu পড়া আর সার্চ করা যায়। ফ্রি, MIT, ~১১৫k স্টার, GitHub Trending #১। **জিরো API ফি** — ওয়েব, GitHub, YouTube, Bilibili ফ্রিতে চলে, কোনো key লাগে না। শুধু পড়ে (read-only) — পোস্ট/কমেন্ট/লাইক করে না, পাসওয়ার্ড চায় না। অ্যাপের AI এজেন্টের রিসার্চের কাজে লাগবে (ট্রেন্ডিং ভিডিও খোঁজা, টপিক রিসার্চ)। **ধরা:** Python CLI (৩.১০+), ফোনে না — ক্লাউডে (GitHub Actions) চলবে; README মূলত চাইনিজ (ইংরেজি ডক আছে); স্পিচ-টু-টেক্সটে Groq/OpenAI key লাগে (অপশনাল)।

## AI অ্যাপ রেফারেন্স (2026-12-02)
**Ronnie ২০২৬-১২-০২-এ বলছে দোনোটা রেফারেন্স হিসাবে রাখো। রেফারেন্স মানে: অ্যাপের ভিতরে ঢুকবে না — AI ওইটা পড়ে শিখবে, তারপর নিজে কোড লিখবে।**
56. **Awesome LLM Apps** — `Shubhamsaboo/awesome-llm-apps` (GitHub) — ১০০+ AI অ্যাপের কালেকশন (RAG অ্যাপ, AI এজেন্ট, চ্যাটবট), কোডসহ ফ্রি, Apache-2.0, ~১৪২k স্টার। রেফারেন্স — কী কী AI অ্যাপ বানানো যায়, তার ১০০+ উদাহরণ আর কোড প্যাটার্ন। **ধরা:** বেশিরভাগ অ্যাপ চালাইতে পেইড API key লাগে — আইডিয়া আর কোড শেখার জন্য, সরাসরি ব্যবহারের জন্য না।
57. **PrivateLM** — `orailnoor/cross-platform-llm-client` (GitHub) — AI চ্যাট অ্যাপ, Flutter-এ বানানো, MIT, ~২.৮k স্টার। ফোনের ভিতরেই GGUF মডেল চলে (llama.cpp, Vulkan GPU) — ইন্টারনেট বন্ধ করলেও চ্যাট চলবে, কোনো API খরচ নাই; সাথে ক্লাউড API-ও (OpenAI, Claude, Gemini, Kimi) একই অ্যাপে। Phone Cluster — কয়েকটা ফোন জুড়ে বড় মডেল চালানো যায়। রেফারেন্স — ফোনে অফলাইন AI চালানোর আইডিয়া, চ্যাট অ্যাপের স্ট্রাকচার। **ধরা:** Flutter-এ বানানো (তোমার অ্যাপ AI Studio-র) — কোড কপি করা যাবে না, শুধু আইডিয়া নেওয়া যাবে; ফোনে মডেল ধীর চলে, মডেল ডাউনলোড GB সাইজের।

**এই রিলগুলা থেকে বাদ দেওয়া (২০২৬-১২-০২ — যাচাই করে বাদ, Ronnie-র অনুমতিতে):** ARTEX (`BaaRai/ARTEX`) — পেনটেস্টিং টুল, কাজ করতে পেইড LLM চাবি (Anthropic/OpenAI) লাগে, আর পেনটেস্টিং অ্যাপের কাজের বাইরে; CodeArts (Huawei) — ওপেন সোর্স না, ফ্রি প্ল্যান নাই, পেইড Huawei Cloud লাগে; Kimi Code (`MoonshotAI/kimi-code`) — টুল ফ্রি, কিন্তু মডেল পেইড (মেম্বারশিপ ~$১৯/মাস বা API চাবি); Qwen Code (`QwenLM/qwen-code`) — রিলের "ফ্রি" কথা পুরানো — ফ্রি OAuth টায়ার ১৫ এপ্রিল ২০২৬-এ বন্ধ হইয়া গেছে, এখন পেইড API লাগে; ZCode — কোনো GitHub রেপোই নাই, ক্লোজড-সোর্স ডেস্কটপ অ্যাপ, GLM প্ল্যান $১৮-১৬০/মাস; MiMo Code (`XiaomiMiMo/MiMo-Code`) — ফ্রি চ্যানেল শুধু লিমিটেড-টাইম প্রোমো, স্থায়ী ফ্রি না, আর এটা আলাদা CLI এজেন্ট, অ্যাপের ভেতরে বসানোর কম্পোনেন্ট না; Understand Anything (`Egonex-AI/Understand-Anything`) — Graphify-র (#৪৭) ডুপ্লিকেট, কিন্তু পুরাটাই LLM-নির্ভর (টোকেন খায়), ফ্রি লোকাল রুট নাই।

## ভিডিও স্কিল + ফ্রি-টিয়ার রেফারেন্স (১০ স্ক্রিনশট থেকে, 2026-12-02 রাত)
**Ronnie-র দেওয়া ১০টা স্ক্রিনশট যাচাই করে ২টা অ্যাড করা হইছে, বাকি ৮টা বাদ (নিচে কারণ সহ)। Remotion, PrivateLM, Awesome LLM Apps, Agent-Reach আগেই লিস্টে আছে।**
58. **AutoClip** — `zhouxiaoka/autoclip` (GitHub) — লম্বা ভিডিও থেকে র‍্যাঙ্ক করা Shorts/Reels বানানো — ক্যাপশন, কভার, টাইটেল, হ্যাশট্যাগসহ। ফ্রি, MIT, ~২০k স্টার। MCP সার্ভার + CLI আছে (`npx skills add zhouxiaoka/autoclip`) — অ্যাপের AI এজেন্ট এটা চালাইতে পারবে। Ollama + Whisper দিয়া ১০০% অফলাইনে চলে — **কোনো পেইড API লাগে না**। #৩১ claude-shorts-এর সাথে মিলে, কিন্তু এটা বড় আর মেইনটেইন করা পাইপলাইন। **ধরা:** ডেস্কটপ অ্যাপটা macOS/Windows-এর — MCP/CLI অংশটাই ক্লাউডে চলবে।
59. **free-for-dev** — `ripienaar/free-for-dev` (GitHub) — ফ্রি টিয়ার আছে এমন SaaS/PaaS/IaaS সার্ভিসের বড় লিস্ট (হোস্টিং, ডাটাবেস, ইমেইল, API, AI) — ~১৪৪k স্টার। রেফারেন্স — অ্যাপ বানানোর সময় AI এই লিস্ট থেকে ফ্রি সার্ভিস খুঁজে নিবে। শুধু মার্কডাউন লিস্ট — **কোনো চাবি লাগে না**।

**এই ১০ স্ক্রিনশট থেকে বাদ দেওয়া (২০২৬-১২-০২):** OpenHands (`OpenHands/OpenHands`, ~৯৫k স্টার, MIT) — আলাদা এজেন্ট প্ল্যাটফর্ম, অ্যাপের ভেতরে বসানোর কম্পোনেন্ট না; চালাইতে Docker + LLM চাবি লাগে; Persona Live (`GVCLab/PersonaLive`, ~৪.৩k স্টার) — রিয়েল-টাইম পোর্ট্রেট অ্যানিমেশন, ১২GB GPU লাগে (Ronnie-র নাই), শুধু রিসার্চের জন্য; Red Ink (`HisMax/RedInk`) — Gemini 3 + Nano Banana Pro পেইড API চাবি লাগে, নন-কমার্শিয়াল লাইসেন্স, Xiaohongshu-র পোস্ট জেনারেটর; MooMoo AI Novel (`xiamucer-/MuMuAINovel`) — OpenAI/Gemini/Anthropic পেইড API চাবি লাগে, চাইনিজ UI-র আলাদা নভেল অ্যাপ; SellBird (`ethanplusai/sellbird`, AGPL-3.0) — কোল্ড-আউটরিচ সেলস টুল, ব্যবসার টুল লিস্টের বাইরে, Claude Pro/Max বা ChatGPT প্ল্যান লাগে; Oracle — ফ্রি টিয়ারসহ সব অ্যাকাউন্টে কার্ড লাগে, Ronnie-র কার্ড নাই (আগেও বাদ দেওয়া হইছে); sohail_systems-এর স্ট্যাক (Cursor, Next.js, MongoDB, Prisma, Google Cloud, Railway, Resend, Paddle, Umami, Sentry...) — পেইড সার্ভিস বা Google সার্ভিস, নতুন কোনো রেপো নাই, Cloudflare/Vercel আগেই আছে/বাদ; ArtCraft (getartcraft.com, ১৩টা অ্যাপ) — ডেস্কটপ স্যুট, লিস্টের জন্য বাদ (আগেই যাচাই করা) — ব্যক্তিগতভাবে ওয়েব ভার্সন (PhotoCraft) থাম্বনেইলের কাজে ব্যবহার করা যাবে। **নোট:** স্ক্রিনশটে "AutoClip MVP" লেখা ছিলো — ট্রেন্ডিং রেপো `zhouxiaoka/autoclip`-ই নেওয়া হইছে (~২০k স্টার); আলাদা ছোট প্রজেক্ট `Farkoal2128/AutoClip-MVP` (মাত্র ৮ স্টার, Windows-অনলি) থাকলে সেটা বাদ যাবে।

## AI চ্যাট অ্যাপ ভিশন রিসার্চ (2026-12-03)
**Ronnie ২০২৬-১২-০৩-এ বলছে সবগুলা যোগ করো — যেগুলা লাগবেই আর যেগুলা নিলে ভালো হয়, সব। ৬২টা নতুন রেপো + ৭টা API। মোট ৫৯ → ১২১টা। (৫টা বাদ দেওয়া হইছে — নিচে কারণ সহ। নম্বরগুলা রিসার্চের আইডি হিসাবে আছে, তাই বাদ যাওয়া নম্বরের জায়গা ফাঁকা থাকবে।)**

### এজেন্ট ফ্রেমওয়ার্ক + অর্কেস্ট্রেশন (৬টা)
60. **pydantic-ai** — `pydantic/pydantic-ai` (GitHub) — টাইপ-সেফ AI এজেন্ট ফ্রেমওয়ার্ক, টুল কল, স্ট্রাকচার্ড আউটপুট, রিয়েলটাইম ভয়েস। চ্যাট+কোড লেখার মূল এজেন্ট ইঞ্জিন। ফ্রি, MIT, ~২১.৫k স্টার। COMPONENT (ক্লাউড, GitHub Actions)। **ধরা:** Gemini ফ্রি টিয়ার দিয়ে চলে।
61. **smolagents** — `huggingface/smolagents` (GitHub) — HF-র হালকা এজেন্ট লাইব্রেরি, এজেন্ট কোড লিখে ভাবে, টুল চালায়। ফ্রি, Apache-2.0, ~৩০.৬k স্টার। COMPONENT (ক্লাউড)। **ধরা:** HF ফ্রি API-তে রেট লিমিট।
62. **vercel/ai** — `vercel/ai` (GitHub) — TypeScript-এ চ্যাট/এজেন্ট UI-র অফিশিয়াল SDK, টোকেন-বাই-টোকেন স্ট্রিমিং উত্তর, টুল কলের লাইভ স্ট্যাটাস। ফ্রি, Apache-2.0, ~২৮.৩k স্টার। COMPONENT (অ্যাপের ভিতরে — এই লিস্টে একমাত্র রেপো যেটা APK/ওয়েব অ্যাপের ভিতরেই চলে)।
63. **agno** — `agno-agi/agno` (GitHub) — হালকা, দ্রুত মাল্টি-এজেন্ট ফ্রেমওয়ার্ক, Agent Teams, Workflows, বিল্ট-ইন মেমরি। ফ্রি, Apache-2.0, ~৪৩.৪k স্টার। COMPONENT (ক্লাউড)। **ধরা:** ৩ এজেন্ট একসাথে মানে API খরচ ~৩ গুণ — ফ্রি লিমিট তাড়াতাড়ি শেষ।
64. **aider** — `Aider-AI/aider` (GitHub) — টার্মিনালে AI পেয়ার প্রোগ্রামার, Git রেপোতে কোড এডিট, টেস্ট চালানো, কমিট। ফ্রি, Apache-2.0, ~৫০.৩k স্টার। REFERENCE (প্রধান) + COMPONENT (ক্লাউডে, হেডলেস মোডে)। **ধরা:** ডেভেলপমেন্ট ধীর।
65. **camel** — `camel-ai/camel` (GitHub) — প্রথম মাল্টি-এজেন্ট ফ্রেমওয়ার্ক, দুই এজেন্ট "ইউজার" আর "অ্যাসিস্ট্যান্ট" ভূমিকায় কথা বলে কাজ শেষ করে। ফ্রি, Apache-2.0, ~১৮.১k স্টার। REFERENCE (প্ল্যানিং/রিভিউ প্যাটার্ন শেখার জন্য)।

### ভয়েস (৬টা)
67. **sherpa-onnx** — `k2-fsa/sherpa-onnx` (GitHub) — এক লাইব্রেরিতেই STT + TTS + VAD + স্পিকার ডায়ারাইজেশন + নয়েজ রিমুভাল, পুরো অফলাইন, ONNX Runtime। ফ্রি, Apache-2.0, ~১৬.৪k স্টার। COMPONENT (Android নেটিভ + WASM + ক্লাউড)। বাংলা: হ্যাঁ (Whisper বাংলা STT, Piper বাংলা TTS)।
68. **whisper.cpp** — `ggml-org/whisper.cpp` (GitHub) — Whisper-এর C/C++ পোর্ট, CPU-তেই চলে, tiny মডেল মাত্র ৭৫MB। ফ্রি, MIT, ~৫৫.৮k স্টার। COMPONENT (Android + WASM + ক্লাউড)। বাংলা: হ্যাঁ। **ধরা:** বড় মডেল ফোনে ভারী — tiny/base-ই ফোনের জন্য ঠিক।
69. **vosk-api** — `alphacep/vosk-api` (GitHub) — ছোট (~৫০MB) অফলাইন STT, স্ট্রিমিং API। ফ্রি, Apache-2.0, ~১৫.৩k স্টার। COMPONENT। বাংলা: হ্যাঁ (অফিশিয়াল মডেল ~৯৪MB) — নির্ভুলতা মাঝারি (WER ~৩৩%)।
70. **kokoro** — `hexgrad/kokoro` (GitHub) — ৮২M প্যারামিটারের TTS, ছোট হয়েও বড় মডেলের মতো প্রাকৃতিক ভয়েস, CPU-তে রিয়েল-টাইম। ফ্রি, Apache-2.0, ~১০.৫k স্টার। COMPONENT। বাংলা: নেই — বাংলা ভয়েসের জন্য Piper-ই থাকবে।
71. **silero-vad** — `snakers4/silero-vad` (GitHub) — ভয়েস অ্যাক্টিভিটি ডিটেকশন, মডেল মাত্র ~২MB। ফ্রি, MIT, ~১০.৮k স্টার। COMPONENT। ভাষা-নিরপেক্ষ।
72. **rnnoise** — `xiph/rnnoise` (GitHub) — রিয়েল-টাইম নয়েজ সাপ্রেশন, খুব হালকা C লাইব্রেরি। ফ্রি, BSD-3-Clause, ~৬k স্টার। COMPONENT।

### কোড চালানো/বিল্ড + APK বিল্ড (৮টা)
74. **capacitor** — `ionic-team/capacitor` (GitHub) — HTML/CSS/JS ওয়েব অ্যাপকে নেটিভ Android/iOS অ্যাপে মোড়ানো। ফ্রি, MIT, ~১৭.২k স্টার। COMPONENT (GitHub Actions-এ বিল্ড হয়ে APK হয়)। "APK বানায়ে দাও"-এর মূল রাস্তা। **ধরা:** Release-এর জন্য একবার keystore বানিয়ে GitHub secret-এ রাখতে হয় (ফ্রি)।
75. **bubblewrap** — `GoogleChromeLabs/bubblewrap` (GitHub) — PWA থেকে Trusted Web Activity APK বানানোর Google-এর অফিশিয়াল CLI। ফ্রি, Apache-2.0, ~৩.২k স্টার। COMPONENT। **ধরা:** APK আসলে ব্রাউজার-চালিত, সাইট অনলাইনে থাকতে হয়।
76. **gradle/actions** — `gradle/actions` (GitHub) — GitHub Actions-এ Gradle/Android বিল্ড সেটআপ + ক্যাশিংয়ের অফিশিয়াল অ্যাকশন। COMPONENT (workflow-এ)। **ধরা:** v6 ডিফল্ট Enhanced Caching প্রোপ্রাইটারি — `cache-provider: basic` দিতে হয়।
77. **pyodide** — `pyodide/pyodide` (GitHub) — ব্রাউজারে চলা পূর্ণ Python (WebAssembly), NumPy/pandas-সহ। ফ্রি, MPL-2.0, ~১৫k স্টার। COMPONENT (WebView-তে WASM)। **ধরা:** প্রথম লোডে ~১০-২০MB।
78. **monaco-editor** — `microsoft/monaco-editor` (GitHub) — VS Code-এর এডিটর, ব্রাউজারে চলে। ফ্রি, MIT, ~৪৭k স্টার। COMPONENT (WebView-তে)।
79. **quickjs-emscripten** — `justjake/quickjs-emscripten` (GitHub) — ব্রাউজারে চলা স্যান্ডবক্সড JavaScript ইঞ্জিন, অবিশ্বস্ত কোড নিরাপদে চালানো যায়। ~১.৭৫k স্টার। COMPONENT। **ধরা:** লাইসেন্স যাচাই হয়নি (LICENSE ফাইল আছে — ব্যবহারের আগে পড়তে হবে); সবচেয়ে দুর্বল পিক।
80. **biome** — `biomejs/biome` (GitHub) — JS/TS-এর লিন্টার + ফরম্যাটার একটাই ফাস্ট বাইনারিতে। ফ্রি, Apache-2.0, ~২৬.৩k স্টার। COMPONENT।
81. **ruff** — `astral-sh/ruff` (GitHub) — অত্যন্ত ফাস্ট Python লিন্টার + ফরম্যাটার (Rust)। ফ্রি, MIT, ~৫১.৭k স্টার। COMPONENT।

### ভিডিও রেন্ডার (৭টা)
82. **PySceneDetect** — `Breakthrough/PySceneDetect` (GitHub) — ভিডিওতে কোথায় সিন কাট হয়েছে বের করে। ফ্রি, BSD-3-Clause, ~৫.৭k স্টার। COMPONENT (GitHub Actions-এ)।
83. **whisper-timestamped** — `linto-ai/whisper-timestamped` (GitHub) — ভয়েস শুনে প্রতিটা শব্দের শুরু/শেষ সময় দেয়, বাংলা-সহ। ফ্রি, AGPL-3.0, ~২.৯k স্টার। COMPONENT (GitHub Actions-এ)। শব্দে শব্দে সিঙ্ক করা বাংলা ক্যাপশনের ওষুধ। **ধরা:** AGPL — APK-র ভিতরে ঢুকানো যাবে না, ক্লাউডে আলাদা প্রসেসে চালাতে হবে।
84. **pysubs2** — `tkarabela/pysubs2` (GitHub) — সাবটাইটেল ফাইল (ASS/SRT/VTT) পড়া, এডিট, স্টাইল। ফ্রি, MIT, ~৪৫৯ স্টার। COMPONENT।
85. **moviepy** — `Zulko/moviepy` (GitHub) — Python-এ ভিডিও এডিটিং, অ্যাসেম্বলি লেয়ার (ফ্রেম+ভয়েস+ক্যাপশন+মিউজিক → ফাইনাল MP4)। ফ্রি, MIT, ~১৫.৩k স্টার। COMPONENT। **ধরা:** v2.0-তে v1 API ভেঙেছে — AI-কে v2 ডক দিয়ে কোড লেখাতে হবে।
86. **librosa** — `librosa/librosa` (GitHub) — অডিও অ্যানালাইসিস, বিট/টেম্পো/লাউডনেস। ফ্রি, ISC, ~৯.৩k স্টার। COMPONENT।
87. **openverse** — `WordPress/openverse` (GitHub) — ৯০ কোটি+ ফ্রি ছবি ও ৫০ লাখ+ অডিও খোঁজার API। ফ্রি, MIT, ~৯২৪ স্টার। COMPONENT (ক্লাউড API কল)। **ধরা:** চাবি ছাড়া ২০ রিকোয়েস্ট/মিনিট, ২০০/দিন।
88. **manim** — `ManimCommunity/manim` (GitHub) — Python-এ কোড লিখে প্রিসাইজ অ্যানিমেটেড এক্সপ্লেইনার/ডায়াগ্রাম ভিডিও (3Blue1Brown-এর টুল)। ফ্রি, MIT, ~৪৩.২k স্টার। COMPONENT (GitHub Actions-এ)। **ধরা:** ভারী ইন্সটল, CPU রেন্ডার ধীর — শুধু ছোট ডায়াগ্রাম শটে।

### 2D/3D অ্যানিমেশন (৬টা)
89. **three.js** — `mrdoob/three.js` (GitHub) — JavaScript 3D লাইব্রেরি, ব্রাউজারে 3D সিন। ফ্রি, MIT, ~১২০k স্টার। COMPONENT (ব্রাউজার/WebView-এ)। নোট: #৩২ threejs-skills শুধু জ্ঞান, ইঞ্জিনটা লিস্টে ছিল না।
90. **phaser** — `phaserjs/phaser` (GitHub) — HTML5 2D গেম/অ্যানিমেশন ফ্রেমওয়ার্ক, ভিতরেই AI এজেন্ট স্কিল আছে। ফ্রি, MIT, ~৪০.৯k স্টার। COMPONENT (ব্রাউজারে)।
91. **rive-wasm** — `rive-app/rive-wasm` (GitHub) — Rive ভেক্টর+রিগ 2D অ্যানিমেশন রানটাইম, AI CLI দিয়ে `.riv` ফাইল লিখতে পারে। ফ্রি, MIT, ~১k স্টার। COMPONENT। **ধরা:** ফ্রি এক্সপোর্টে ছোট Rive splash দেখায়।
92. **lottie-web** — `airbnb/lottie-web` (GitHub) — After Effects অ্যানিমেশন JSON হিসাবে ব্রাউজারে চালানো। ফ্রি, MIT, ~৩২.৮k স্টার। COMPONENT।
93. **BlenderProc** — `DLR-RM/BlenderProc` (GitHub) — Python স্ক্রিপ্ট দিয়ে Blender-এ প্রসিডিউরাল সিন বানানো। ফ্রি, GPL-3.0, ~৩.৮k স্টার। COMPONENT (GitHub Actions-এ headless Blender)। **ধরা:** আসল উদ্দেশ্য ট্রেনিং ডেটা — অ্যাডাপ্ট করতে হবে; Cycles CPU-তে ধীর — Eevee ব্যবহার করতে হবে।
95. **blenderkit** — `BlenderKit/blenderkit` (GitHub) — Blender-এর অফিশিয়াল ফ্রি অ্যাড-অন, ফ্রি CC0/CC-BY অ্যাসেট (গ্রামের বাড়ি, গাছ, HDRI)। ফ্রি, GPL-2.0, ~২৯৯ স্টার। COMPONENT (GitHub Actions-এ)। **ধরা:** অ্যাকাউন্ট ছাড়া শুধু ফ্রি সিলেকশন।

### সোশ্যাল API + রেপো (২টা API + ৬টা রেপো)
**API-A: YouTube Data API v3 + Analytics API** — ফ্রি, $0, কোটা ১০,০০০ ইউনিট/দিন (আপলোড ১,৬০০ = দিনে ~৬টা)। ভিডিও আপলোড, টাইটেল/ট্যাগ/থাম্বনেইল, কমেন্ট রিপ্লাই, অ্যানালিটিক্স। বাস্তব ফ্লো: API আপলোড → Studio-তে এক ট্যাপে পাবলিক। **ধরা:** OAuth + অডিট; Testing মোডে refresh token ৭ দিনে মরে।
**API-B: Meta Graph API / Instagram Graph API** — কল প্রতি $0, কিন্তু গেট কাগজে: ডেভেলপার অ্যাপ + App Review + Business Verification। **ধরা (আসল দেয়াল):** SMS বা ক্রেডিট কার্ড (কার্ড নেই, SMS ৬টা নম্বরে আসেনি); Business Verification-এ আইনি কাগজ (NID/ব্যাংক নেই)। আপাতত স্থগিত।
96. **google-api-python-client** — `googleapis/google-api-python-client` (GitHub) — Google-এর অফিশিয়াল Python ক্লায়েন্ট, YouTube কানেক্ট। ফ্রি, Apache-2.0, ~৯k স্টার। COMPONENT (ক্লাউড)।
97. **api-samples** — `youtube/api-samples` (GitHub) — YouTube-এর অফিশিয়াল কোড স্যাম্পল (Python/JS/Java/Go/PHP)। ~৬k স্টার। REFERENCE। **ধরা:** লাইসেন্স যাচাই হয়নি — ব্যবহারের আগে LICENSE ফাইল দেখতে হবে।
98. **facebook-sdk** — `mobolic/facebook-sdk` (GitHub) — Python-এ Facebook Graph API-র হালকা SDK। ফ্রি, Apache-2.0, ~২.৮k স্টার। COMPONENT (ক্লাউড)।
99. **instagrapi** — `subzeroid/instagrapi` (GitHub) — Instagram-এর আনঅফিশিয়াল private API। ~৭.২k স্টার। REFERENCE ONLY। **ধরা (গুরুতর):** ব্যানের ঝুঁকি — আসল Anya অ্যাকাউন্টে COMPONENT হিসাবে বসানো যাবে না।
100. **instaloader** — `instaloader/instaloader` (GitHub) — লগইন ছাড়াই পাবলিক IG প্রোফাইল/হ্যাশট্যাগ/স্টোরি/ক্যাপশন টানা। ফ্রি, MIT, ~১৪k স্টার। COMPONENT (read-only রিসার্চ, ক্লাউডে)।
101. **youtube-transcript-api** — `jdepoix/youtube-transcript-api` (GitHub) — চাবি/কোটা ছাড়াই যেকোনো পাবলিক YouTube ভিডিওর ট্রান্সক্রিপ্ট। ফ্রি, MIT, ~৮.৭k স্টার। COMPONENT (read-only রিসার্চ)। **ধরা:** আনডকুমেন্টেড পথ — যেকোনো দিন ভাঙতে পারে।

### ইনকাম ব্রেইন (৪টা)
102. **osmnx** — `gboeing/osmnx` (GitHub) — OpenStreetMap থেকে চট্টগ্রামের রেস্টুরেন্ট/দোকান/কোচিংয়ের নাম, ঠিকানা, ফোন — চাবি/কার্ড লাগে না। ফ্রি, MIT, ~৫.৯k স্টার। COMPONENT (GitHub Actions-এ)। **ধরা:** বাংলাদেশের OSM ডেটা অসম্পূর্ণ।
103. **ddgs** — `deedy5/ddgs` (GitHub) — চাবি ছাড়া ফ্রি ওয়েব সার্চ (DuckDuckGo/Bing/Brave/Google), MCP সার্ভার আছে। ফ্রি, MIT, ~৩.১k স্টার। COMPONENT। **ধরা:** অফিশিয়াল API না — ঘন ঘন চালালে সাময়িক ব্লক।
104. **trendspyg** — `flack0x/trendspyg` (GitHub) — Google Trends-এর ফ্রি Python লাইব্রেরি, pytrends-এর অফিশিয়াল উত্তরসূরি। ফ্রি, MIT, ~৭৩ স্টার। COMPONENT। **ধরা:** নতুন (নভেম্বর ২০২৫), রেট-লিমিট সেনসিটিভ।
105. **theHarvester** — `laramies/theHarvester` (GitHub) — ডোমেইন দিলে পাবলিক সোর্স থেকে ইমেইল বের করে। ফ্রি, GPL-2.0, ~১৮.৫k স্টার। COMPONENT (GitHub Actions-এ CLI)। **ধরা:** ডোমেইন লাগে — লোকাল ব্যবসার বেশিরভাগেরই ডোমেইন নাই।

### মেমরি/পারসোনা + ফোনে লোকাল LLM (৮টা)
108. **mem0** — `mem0ai/mem0` (GitHub) — কথোপকথন থেকে ফ্যাক্ট বের করে ভেক্টর স্টোরে জমায়, পরে মনে করিয়ে দেয় — AI এজেন্টের "মেমরি লেয়ার"। ফ্রি, Apache-2.0, ~৬৯.৯k স্টার। REFERENCE + COMPONENT (ক্লাউড)। **ধরা:** ডিফল্টে OpenAI চাবি চায় — ফ্রি রুটে Gemini ফ্রি টিয়ার + লোকাল Qdrant।
109. **letta** — `letta-ai/letta` (GitHub) — এজেন্ট নিজে নিজের "কোর মেমরি" এডিট করে (MemGPT)। ফ্রি, Apache-2.0, ~২৫.৬k স্টার। REFERENCE। **ধরা:** V1 সেলফ-হোস্ট সার্ভার রিটায়ার্ড — Cloud-first।
110. **llama.cpp** — `ggml-org/llama.cpp` (GitHub) — GGUF মডেল CPU-তে চালানোর C++ ইঞ্জিন, ফোনে অফলাইন চ্যাটের ভিত্তি। ফ্রি, MIT, ~১৩৭k স্টার। COMPONENT (নেটিভ)।
111. **mlc-llm** — `mlc-ai/mlc-llm` (GitHub) — LLM-কে ফোনের GPU-র জন্য কম্পাইল করে (TVM), Adreno GPU-তে চলে। ফ্রি, Apache-2.0, ~২৩.৫k স্টার। COMPONENT (নেটিভ Android)। **ধরা:** প্রতিটা মডেল আগে থেকে কম্পাইল করতে হয়।
112. **web-llm** — `mlc-ai/web-llm` (GitHub) — WebGPU দিয়ে ব্রাউজারের ভিতরেই LLM চালায় — একমাত্র রুট যেটা APK-র ভিতরে সরাসরি বসে। ফ্রি, Apache-2.0, ~১৯.৪k স্টার। COMPONENT (ওয়েব/APK)। **ধরা:** WebGPU লাগে; প্রথমবার মডেল ডাউনলোড ২GB+; ৮GB RAM ফোনে 3B মডেলই সীমা।
113. **pocketpal-ai** — `a-ghorbani/pocketpal-ai` (GitHub) — ফোনেই GGUF চ্যাট অ্যাপ (অফলাইন, পারসোনা, অন-ডিভাইস ভয়েস)। ফ্রি, MIT, ~১০k স্টার। REFERENCE (ডিজাইন শেখা)।
114. **chroma** — `chroma-core/chroma` (GitHub) — এমবেডিং সার্চের ডাটাবেস, মেমরির স্টোরেজ (mem0-র নিচে) + RAG। ফ্রি, Apache-2.0, ~২৯.৮k স্টার। COMPONENT (ক্লাউড)। **ধরা:** নিজে এমবেডিং বানায় না — ফ্রি রুটে লোকাল এমবেডিং মডেল লাগে।
115. **SillyTavern** — `SillyTavern/SillyTavern` (GitHub) — ক্যারেক্টার কার্ড + লোরবুক + সারাংশ-ভিত্তিক মেমরি, "Ronnie-র মতো স্টাইল" শেখানো। ফ্রি, AGPL-3.0, ~৩৬.৩k স্টার। REFERENCE। **ধরা:** AGPL — কোড নিলে সোর্স খুলে দিতে হয়, শুধু আইডিয়া নেওয়া নিরাপদ।

**নেওয়ার ক্রম (সুপারিশ):** #62, #60/#61, #67, #108+#114, #74+#76, #83, #89+#88, #102+#103, #112, #82+#85।
**এই রিসার্চ থেকে বাদ দেওয়া (২০২৬-১২-০৩ — Ronnie-র নির্দেশ: ফোনে চলবে না / কম্পিউটার-সার্ভার লাগে, তাই বাদ):** n8n (#৬৬) — ২৪/৭ সার্ভার লাগে (৪GB RAM); OpenVoice (#৭৩) — ভয়েস ক্লোনিংয়ে GPU লাগে, ফোনে চলবে না; ComfyUI (#৯৪) — লোকাল ইমেজ জেনে GPU লাগে (৪GB+ VRAM); twenty (#১০৬) — CRM চালাইতে ২৪/৭ সার্ভার লাগে (~$১০-২৫/মাস); syncpay-bd (#১০৭) — bKash/Nagad SMS ভেরিফিকেশনের ইঞ্জিন ২৪/৭ চালু রাখতে সার্ভার লাগে।


### ভবিষ্যতের জন্য আরও — সিনিয়র-ডেভ গ্যাপ-ফিলার (৭টা)
**Ronnie ২০২৬-১২-০৩ ০১:০৪-এ বলছে ৭টাই নাও। আগের ১১০টার আসল গ্যাপ ভরা — অ্যাপটাকে মোস্ট পাওয়ারফুল করার জন্য।**

116. **docling** — `docling-project/docling` (GitHub) — PDF/DOCX/PPTX/HTML ফাইল পড়ে পরিষ্কার Markdown বানায় — RAG-এর খাবার। IBM Research-এর, এখন LF AI & Data ফাউন্ডেশন। ফ্রি, MIT, ~৭১k স্টার। COMPONENT (GitHub Actions-এ)।
117. **sentence-transformers** — `UKPLab/sentence-transformers` (GitHub) — লোকাল এমবেডিং বানানো (বাংলা-সহ ১০০+ ভাষা) — mem0+chroma-র মেমরি কাজ করার জন্য এটা লাগবেই, নইলে মেমরি OpenAI চাবি চাইবে। ফ্রি, Apache-2.0, ~১৯k স্টার। COMPONENT (GitHub Actions-এ)।
118. **huggingface_hub** — `huggingface/huggingface_hub` (GitHub) — Hugging Face-এর অফিশিয়াল Python ক্লায়েন্ট — মডেল/ডেটাসেট ডাউনলোড করা; লোকাল LLM ফোনে আসবে কীভাবে, এটাই সেই রাস্তা। ফ্রি, Apache-2.0, ~৪k স্টার। COMPONENT।
119. **pipecat** — `pipecat-ai/pipecat` (GitHub) — রিয়েল-টাইম ভয়েস + মাল্টিমোডাল এজেন্ট ফ্রেমওয়ার্ক — STT → LLM → TTS পাইপলাইন, টার্ন-টেকিং, WebRTC/WebSocket; Android ক্লায়েন্ট SDK আছে। ফ্রি, BSD-2-Clause, ~১৭.৬k স্টার। COMPONENT (ক্লাউড + Android SDK)।
120. **moondream** — `m87-labs/moondream` (GitHub) — ছোট ভিশন ল্যাঙ্গুয়েজ মডেল (২B + ০.৫B এজ ভার্সন) — ফোনেই চলে; ছবি দেখে প্রশ্নের জবাব, OCR, অবজেক্ট ডিটেকশন। ফ্রি, Apache-2.0, ~১০k স্টার। COMPONENT (ফোনে নেটিভ / ক্লাউডে)।
121. **promptfoo** — `promptfoo/promptfoo` (GitHub) — প্রম্পট/এজেন্ট/RAG টেস্ট করা + রেড-টিমিং — প্রম্পট বদলাইলে অ্যাপটা খারাপ হয়ে যাচ্ছে কিনা ধরা যাবে; eval ১০০% লোকালি চলে। ফ্রি, MIT, ~২৮k স্টার। COMPONENT (GitHub Actions-এ)।
122. **MiniCPM-V** — `OpenBMB/MiniCPM-V` (GitHub) — ফোনে চলা মাল্টিমোডাল মডেল পরিবার (ছবি+ভিডিও+কথা বোঝে) — moondream-এর বড় ভাই, ছবি বোঝায় আরও ভালো। ফ্রি, ~২৭k স্টার। COMPONENT (ফোনে নেটিভ)।

### ফ্রি API + ছবি/স্কিল — GitHub-এর বাইরে থেকে (২০২৬-১২-০৩)
**Ronnie ২০২৬-১২-০৩ ১১:০২-এ বলছে সবগুলা যোগ করো। GitHub-এর বাইরের সোর্স + ছবি/কোডের গ্যাপ।**

**API-C: Pollinations.ai** — ছবি বানানো (FLUX) + টেক্সট — চাবি লাগে না, সাইনআপ লাগে না, শুধু URL দিলেই ছবি আসে। Gemini ফ্রি শেষ হইলে ছবির ব্যাকআপ। **ধরা:** বানানো ছবি CDN URL-এ পাবলিক থাকে; img2img নাই।
**API-D: GitHub Models** — GPT-4o-mini (৫০ req/min), DeepSeek V3, Llama 3.3 70B, Phi-4 — তোমার GitHub অ্যাকাউন্ট + PAT দিয়েই ফ্রি, কার্ড লাগে না, OpenAI-কমপ্যাটিবল। ব্যাকআপ ব্রেইন #১। **ধরা:** দিনে ~১,৫০০ req, ডেভেলপমেন্টের জন্য।
**API-E: OpenRouter ফ্রি মডেল** — `:free` মডেল (DeepSeek, Qwen, Llama ফ্রি) — তোমার OpenRouter অ্যাকাউন্ট আগেই আছে। ব্যাকআপ ব্রেইন #২।
**API-F: Groq ফ্রি টিয়ার** — Llama 3.3 70B, সবচেয়ে ফাস্ট (~২৫০ tok/s), ৩০ req/min, কার্ড ছাড়া ফ্রি — তোমার চাবি আগেই বানানো আছে। ব্যাকআপ ব্রেইন #৩।
**API-G: Cerebras ফ্রি টিয়ার** — Llama 3.1 70B, ১০ req/min, কার্ড ছাড়া ফ্রি। ব্যাকআপ ব্রেইন #৪।

**skills.sh** — Vercel-এর স্কিল ফাইলের বাজার — AI নিজে ওখান থেকে SKILL.md খুঁজে নিবে (সোর্স, আলাদা নম্বর না)।

123. **rembg** — `danielgatis/rembg` (GitHub) — ছবির ব্যাকগ্রাউন্ড মুছে ফেলা, CPU-তেই চলে (u2netp মডেল মাত্র ৪.৭MB) — থাম্বনেইল + প্রোডাক্ট ফটোর জন্য। ফ্রি, MIT, ~২৫.৬k স্টার। COMPONENT (GitHub Actions-এ)। **ধরা:** ডিফল্ট BRIA মডেল কমার্শিয়াল কাজে পেইড লাইসেন্স চায় — u2net/isnet মডেল ব্যবহার করতে হবে।
124. **expo/skills** — `expo/skills` (skills.sh বাজার থেকে) — React Native / মোবাইল অ্যাপ বানানোর বেস্ট-প্র্যাকটিস স্কিল — ফোনের অ্যাপের জন্য। REFERENCE।
125. **vercel-labs/agent-skills** — `vercel-labs/agent-skills` (skills.sh বাজার থেকে) — React/Next.js/ওয়েব ডিজাইনের বেস্ট-প্র্যাকটিস স্কিল — ওয়েব অ্যাপের জন্য। REFERENCE।
126. **local-notifications** — `@capacitor/local-notifications` (GitHub: `ionic-team/capacitor-plugins`) — ফোনে নোটিফিকেশন দেওয়া, সার্ভার ছাড়াই — অ্যাপটা তোমাকে ডাকবে ("ভিডিও রেডি", "ক্লায়েন্ট রিপ্লাই দিছে") যখন তুমি অ্যাপের দিকে তাকায়ে নাই। ফ্রি, MIT, Capacitor-এর অফিশিয়াল প্লাগইন। COMPONENT (APK-র ভিতরে)। **ধরা:** Android 13+ -এ নোটিফিকেশন পারমিশন চাইতে হয়।

**বাদ দেওয়া:** Hugging Face Inference API ফ্রি টিয়ার — ২০২৬-এর শরতে বন্ধ হইছে (ফ্রি অ্যাকাউন্টে এখন ক্রেডিট নাই, ৪০২ এরর) — Pollinations দিয়েই ফ্রি ছবির কাজ হবে।

## প্ল্যান (বদলানো ২০২৬-১২-০৩ ১১:১১ — Ronnie-র নির্দেশ)
- আপাতত এটা আমাদের নিজেদের ব্যবহারের জন্য। ভবিষ্যতে অফিশিয়ালভাবে ছাড়া যেতেও পারে, নাও পারে — আপাতত এভাবেই থাকবে।
- **কোনো প্রম্পট না, AI Studio না — Muse নিজে অ্যাপটা বানাবে।** শর্ত একটাই: পুরা অ্যাপ একসাথে না — একটা একটা ধাপে (নাম → লোগো → UI → থিম → ডিজাইন → ...), প্রতিটা ধাপে Ronnie দেখে সিলেক্ট করবে, তারপর পরের ধাপ।
- সব ধাপ শেষ হইলে Muse অ্যাপটা বানায়ে GitHub Actions (ফ্রি ক্লাউড) দিয়া APK বানাবে — Ronnie ফোনে ডাউনলোড করে ইন্সটল করবে (sideload, Play Store না)।
- ফোনে অ্যাপটা চলবে, ভারী কাজ (রেন্ডার) ক্লাউডে হবে — ফোন থেকে বোতাম চাপবে, ভিডিও ফোনে চলে আসবে।
