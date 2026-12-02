<div align="center">

# 🎬 Cinema — Steam theme (Millennium)

**A dark, cinematic Steam inspired by streaming apps.**

> 🚧 **Work in progress.** The Home page and the dock are ready; Library, Store, Community and Downloads are still being redesigned.

[English](#english) · [العربية](#العربية)

![Cinema home](docs/home-hero.jpg)

</div>

---

## English

Cinema turns Steam's library into something that feels like a streaming app.

### ✨ What's in it
- **Cinema Home** — a big moving hero of your latest games (slow cinematic zoom, crossfades every few seconds) with logo, developer, genres, year, ratings, achievements, hours played, description and **▶ Play / View details**.
- **Rows** you can scroll smoothly, with a *back to start* button at the end:
  - Continue Playing (with achievement progress)
  - Your Top 10 (big outlined numbers)
  - **Platforms** — Steam, your emulators (PlayStation, PS2, PS3, Nintendo Switch…) with their logos, non-Steam games
  - **Studios**, **Franchises**, **Publishers** — collage cards
  - **Genres** and **Decades**
  - every card opens a full-screen grid of those games
- **Dock** at the bottom (Home, Library, Store, Community, Downloads, Stats, Discover, Friends, Add a game, Settings) — dim until you point at it, then it lights up and the icons grow. It replaces the top STORE / LIBRARY / COMMUNITY tabs and the bottom bar.
- The game list on the left **tucks into the edge** and slides out on hover.
- **Store & Community**: black background, rounded cards that lift on hover, pill buttons, wider layout on big screens, Steam's navy panels recoloured automatically.
- Works with the colour presets / OLED / *game colours* of the Game Ratings plugin.

![Rows](docs/home-rows.jpg)

![Store](docs/store.jpg)

### 📥 Install

**Before you start:** Windows, Steam installed in the normal place (`C:\Program Files (x86)\Steam`). Takes about 5 minutes.

**Needed:** the **[Game Ratings](https://github.com/moahmmed597/game-ratings)** plugin, which draws the Cinema Home and the dock. Install it first (its page has the same easy steps).

1. **Millennium:** download the installer from **[steambrew.app](https://steambrew.app)**, close Steam completely (right-click the Steam icon near the clock → **Exit**), run the installer, then open Steam.
2. **Download the theme:** green **Code** button → **Download ZIP** (or **[direct link](https://github.com/moahmmed597/cinema-theme/archive/refs/heads/main.zip)**), then unzip it (right-click → *Extract All*).
3. **Copy:** close Steam completely, then copy the `Cinema` folder into `C:\Program Files (x86)\Steam\millennium\themes\`
   → you should end up with `...\millennium\themes\Cinema\skin.json`
4. **Turn it on:** open Steam → **Steam → Settings → Millennium → Themes** → choose **Cinema** → restart Steam when asked.

**Go back:** pick your previous theme in **Millennium → Themes**. **Update:** download the ZIP again and copy `Cinema` over the old one.

### 🤖 Install it with an AI assistant

Copy the text below (copy button at the top-right of the box) and paste it into an AI assistant. Assistants that can use your computer (**Claude Code, Antigravity, Cursor, Copilot agent**…) will do it for you and ask before each step. Chat assistants (**ChatGPT, Claude, Gemini**…) will walk you through it one step at a time.

```text
Help me install the "Cinema" Millennium theme for Steam on Windows.
Repository: https://github.com/moahmmed597/cinema-theme

Rules:
- Only download from steambrew.app and GitHub (github.com/moahmmed597). Nothing else.
- Never ask for, read or touch my Steam password, Steam Guard codes, login files
  (config\loginusers.vdf, ssfn* files) or anything in my Steam account.
- Ask me before every step that changes something, and tell me what it will do.
- If you cannot run commands on my PC, guide me one step at a time and wait for me.

Steps:
1. Check whether Millennium is installed: the folder
   "C:\Program Files (x86)\Steam\millennium" exists (Steam might be installed elsewhere,
   check with me). If not, have me download and run the installer from https://steambrew.app
2. Download https://github.com/moahmmed597/cinema-theme/archive/refs/heads/main.zip
   and extract it to a temporary folder.
3. Check that the "Game Ratings" Millennium plugin is installed
   (folder "<Steam folder>\millennium\plugins\game-ratings"). If not, install it from
   https://github.com/moahmmed597/game-ratings first (follow its README).
4. Make sure Steam is fully closed (no steam.exe running).
5. Copy the folder "Cinema" from the extracted files into
   "<Steam folder>\millennium\themes\" (overwrite an older copy if there is one).
6. Start Steam, then tell me to open Steam > Settings > Millennium > Themes,
   choose "Cinema" and restart Steam.
7. Delete the temporary download folder and tell me what was installed,
   and how to go back to my previous theme (Millennium > Themes).
```


---

## العربية

<div dir="rtl">

ثيم **Cinema** يخلي مكتبة ستيم كأنها تطبيق أفلام ومسلسلات.

> 🚧 **تحت التطوير:** الصفحة الرئيسية والشريط السفلي جاهزين، والمكتبة والمتجر والمجتمع والتحميلات لسا نشتغل عليهم.

### ✨ وش فيه
- **الصفحة الرئيسية السينمائية:** خلفية كبيرة متحركة لآخر ألعابك (زوم سينمائي بطيء، وتتبدل كل كم ثانية). عليها الشعار والمطوّر والأنواع والسنة والتقييمات والأتشيفمنت وساعات اللعب والوصف، وزر **▶ Play** وزر **View details**.
- **صفوف** تتحرك بنعومة، وفي آخر كل صف زر يرجعك للبداية:
  - Continue Playing مع نسبة الأتشيفمنت.
  - Top 10 بالأرقام الكبيرة.
  - **Platforms:** ستيم والمحاكيات (بلايستيشن وPS2 وPS3 وسويتش…) بشعاراتها، والألعاب اللي برا ستيم.
  - **الاستوديوهات** و**السلاسل** و**الناشرين** ببطاقات فيها صور ألعابهم.
  - **الأنواع** و**العقود**.
  - أي بطاقة تفتح شاشة كاملة فيها كل ألعاب المجموعة.
- **شريط سفلي (Dock):** باهت لين تقرّب الماوس، بعدها يتوضح والأيقونات تكبر. يحل محل أزرار STORE / LIBRARY / COMMUNITY فوق وشريط ستيم السفلي.
- **قائمة الألعاب اليسار** تنطوي على الحافة وتطلع لما توقف عليها الماوس.
- **المتجر والمجتمع:** خلفية سوداء، وبطاقات مستديرة ترتفع لما توقف عليها، وأزرار دائرية، وعرض أكبر على الشاشات الكبيرة، والألوان الزرقاء حقت ستيم تتحول تلقائياً.
- يمشي مع ألوان إضافة Game Ratings ووضع OLED و*ألوان اللعبة*.

### 📥 التثبيت

**قبل لا تبدأ:** تحتاج ويندوز، وستيم مثبت في مكانه العادي (`C:\Program Files (x86)\Steam`). يأخذ حوالي ٥ دقايق.

**مطلوب:** إضافة **[Game Ratings](https://github.com/moahmmed597/game-ratings)**، لأنها هي اللي ترسم الصفحة الرئيسية والشريط السفلي. ثبّتها أول، وصفحتها فيها نفس الخطوات السهلة.

1. **Millennium:** حمّل برنامج التثبيت من **[steambrew.app](https://steambrew.app)**، وسكّر ستيم كامل (كليك يمين على أيقونة ستيم جنب الساعة ← **Exit**)، وشغّل برنامج التثبيت، وبعدها افتح ستيم.
2. **حمّل الثيم:** الزر الأخضر **Code** ← **Download ZIP**، أو من **[الرابط المباشر](https://github.com/moahmmed597/cinema-theme/archive/refs/heads/main.zip)**، وفك الضغط: كليك يمين ← *Extract All*.
3. **انسخه:** سكّر ستيم كامل، وانسخ مجلد `Cinema` إلى `C:\Program Files (x86)\Steam\millennium\themes\`
   ← لازم يصير عندك الملف `...\millennium\themes\Cinema\skin.json`
4. **شغّله:** افتح ستيم ← **Steam ← Settings ← Millennium ← Themes** ← اختر **Cinema** ← وأعد تشغيل ستيم لما يطلب منك.

**للرجوع:** اختر ثيمك القديم من **Millennium ← Themes**. **التحديث:** حمّل الـZIP من جديد وانسخ `Cinema` فوق القديم.

### 🤖 ثبّته بمساعدة الذكاء الاصطناعي

انسخ النص اللي تحت (زر النسخ فوق يمين المربع) والصقه عند أي مساعد ذكاء اصطناعي. المساعدات اللي تقدر تشتغل على جهازك (**Claude Code وAntigravity وCursor وCopilot**…) تسوي الخطوات عنك وتستأذنك قبل كل خطوة. ومساعدات المحادثة (**ChatGPT وClaude وGemini**…) تمشي معك خطوة خطوة.

النص بالإنقليزي عشان كل المساعدات تفهمه بدقة، واكتب بعده *«كلمني بالعربي»* لو تبيه يرد عليك بالعربي.

<div dir="ltr">

```text
Help me install the "Cinema" Millennium theme for Steam on Windows.
Repository: https://github.com/moahmmed597/cinema-theme

Rules:
- Only download from steambrew.app and GitHub (github.com/moahmmed597). Nothing else.
- Never ask for, read or touch my Steam password, Steam Guard codes, login files
  (config\loginusers.vdf, ssfn* files) or anything in my Steam account.
- Ask me before every step that changes something, and tell me what it will do.
- If you cannot run commands on my PC, guide me one step at a time and wait for me.

Steps:
1. Check whether Millennium is installed: the folder
   "C:\Program Files (x86)\Steam\millennium" exists (Steam might be installed elsewhere,
   check with me). If not, have me download and run the installer from https://steambrew.app
2. Download https://github.com/moahmmed597/cinema-theme/archive/refs/heads/main.zip
   and extract it to a temporary folder.
3. Check that the "Game Ratings" Millennium plugin is installed
   (folder "<Steam folder>\millennium\plugins\game-ratings"). If not, install it from
   https://github.com/moahmmed597/game-ratings first (follow its README).
4. Make sure Steam is fully closed (no steam.exe running).
5. Copy the folder "Cinema" from the extracted files into
   "<Steam folder>\millennium\themes\" (overwrite an older copy if there is one).
6. Start Steam, then tell me to open Steam > Settings > Millennium > Themes,
   choose "Cinema" and restart Steam.
7. Delete the temporary download folder and tell me what was installed,
   and how to go back to my previous theme (Millennium > Themes).
```

</div>


</div>
