# Farm water alert on Telegram with n8n (free, step by step)
*From the AgriWorldX video "n8n Tutorial for Beginners: Farm Water Alert on Telegram". Every step was run on a Windows laptop in December 2026 (n8n 2.50.7, Node.js 24.23). Example farm, made-up numbers.*

**Files in this folder:** `water_checks.js` (the Code node), `alert_text.txt` (all message texts), `example_days.csv` (days 22–27), `barn1_water_alert_workflow.json` and `barn1_morning_reminder_workflow.json` (import with ⋯ → Import from File; then pick your table, your Telegram credential and paste your own chat ID — the files contain no token and no chat ID).

**This is a helper, not an alarm system. Keep your barn alarms. The limits are examples: set real limits with your vet or nutritionist.**

**Time:** 8 short sessions of 30–60 min, about 3 weeks of evenings or weekends.
**Cost:** $0 (n8n on your laptop + a free Telegram bot).
**At the end you'll have:** a morning form → a table that fills itself → 3 checks → an alert on your phone in Telegram.

**Why a form first, and not Telegram replies?** Telegram only accepts an **HTTPS** webhook address, and n8n on your laptop runs on plain `http://localhost`, so Telegram can't deliver the farmer's replies to it. *Sending* messages to Telegram works fine from the laptop. So:
- **Level 1:** numbers come in through a form, and alerts go out to Telegram.
- **Level 2:** numbers come in as Telegram replies, which needs a tunnel or hosted n8n.

---

## Step 1 – Take the free beginner course (about 2 h, split it)
- Go to **learn.n8n.io** → the Foundations course **N8N101 Essentials: Your First Workflows** (free, with a certificate).
- **Done when** you can explain in your own words: trigger, node, item, expression, credential.

## Step 2 – Install n8n on your laptop (30 min)
1. Install **Node.js 24**. On nodejs.org the download page now shows **v26** first: open the version menu and pick **v24** (n8n 2.50 needs Node 24 or newer; I tested with 24.23.0). Install with the default options.
2. Open **Command Prompt**. Optional, before recording: type `prompt $G` and then `cls`, so the window doesn't show your user name.
3. Check the version: `node --version` should show `v24.…`
4. Start n8n: `npx n8n` → it asks "Ok to proceed? (y)" → type `y`.
   - The first time takes a few minutes. Yellow **"npm warn deprecated…"** lines are normal; ignore them.
   - If Windows Firewall asks about Node.js, you can click **Cancel**: n8n only needs your own computer (localhost).
   - When you see "Editor is now accessible", open **http://localhost:5678** in your browser.
5. Create the owner account with **first name "AgriWorldX"** and agriworldx1@outlook.com, so screen recordings never show your name.
   - n8n then shows a short survey and a "free license key" offer. Both are optional; you can skip them.
6. n8n opens its **Assistant** page. Click the **house icon (Overview)** on the left to get to your workflows.
7. To stop n8n, press Ctrl+C in that window. n8n only runs while this window is open and the laptop is awake. That's fine for learning; real farms will need hosting later.
- **Done when** Overview says "Let's build your first automation".

## Step 3 – Make your bot and send your first message (30 min)
1. In Telegram, open **@BotFather** (blue check) → **Start** → `/newbot` → name: *AgriWorldX Farm Bot* → username ending in `bot` (e.g. `agriworldx_farm_bot`). Copy the **token**.
   - The token is a password. Never show it on screen or in a video. If it leaks, use `/revoke` in BotFather.
2. Tap the link to your new bot → **Start** → send `hi`. (A bot can't message you until you message it first.)
3. In your browser, open `https://api.telegram.org/bot<TOKEN>/getUpdates` (your token instead of `<TOKEN>`, no space after "bot"). Find `"chat":{"id":123456789`. That number is your **chat ID**. Keep it private too.
   - Address starts with `api.telegram.org`, **not** `www.api…`. Some security software warns about the `www` version.
   - `{"ok":false,"error_code":404,"description":"Not Found"}` → the token is missing or wrong in the address.
   - `{"ok":true,"result":[]}` → send your bot another message and refresh.
4. In n8n: **Create workflow** → **Add first step… → Trigger manually** → **+** → search **Telegram** → **Send a text message**.
   - Credential → **Create new credential** → paste the token into **Access Token** → **Save**.
   - Chat ID = your number.
   - Text = `Hello from the farm bot 🐔`
   - Click **Execute step**.
5. Before any recording: Telegram → Settings → Privacy → **Phone number → Nobody**.
- **Done when** your phone buzzes. You'll notice a second line, "This message was sent automatically with n8n". To remove it: **Add Field → Append n8n Attribution → off**.

## Step 4 – The 8:30 reminder (20 min)
1. Workflow **⋯** menu → **Settings** → **Timezone**. It starts on *Default – America/New York*; type your city and pick it (mine: **America/Vancouver**) → **Save**.
2. Select the manual trigger and press Delete. Then **+** → **On a schedule**:
   - Trigger Interval **Days**, Days Between Triggers **1**, Trigger at Hour **8am**, Trigger at Minute **30**.
   - Drag from the schedule's dot to the Telegram node to connect them.
3. Text: `Good morning! Please enter today's Barn 1 numbers.`
4. **Test it without waiting until tomorrow:** set the hour and minute to 2–3 minutes from now → **Publish** → **Publish**. It runs some time inside that minute (n8n picks the second). Check the **Executions** tab: you'll see the run with a time and "Succeeded".
5. Then set it back to 8am / 30 and **Publish** again (the Publish button shows a yellow dot when there are unpublished changes).
- **Done when** the message arrives by itself.
- Remember: at 8:30 the laptop must be on and the `npx n8n` window open, or nothing is sent.

## Step 5 – The form and the table (45 min)
1. **Overview → Data tables → Create data table** → name `barn1_daily` → **From scratch** → **Create**. Then **Add Column** five times: `day`, `water`, `feed`, `dead`, `temp`, each with Type **number**.
   - Use lowercase with no spaces, because the form uses the same names.
2. New workflow **"Barn 1 water alert"** → **On form submission**:
   - Form Title: *Barn 1 – morning numbers*
   - **Add Form Element** five times: Label `day`, `water`, `feed`, `dead`, `temp`; Element Type **Number**; **Add Attributes → Required Field** on.
3. Node **+** → **Data table** → **Insert row** → table `barn1_daily` → **Map Each Column Manually** → drag each form field onto its column. (Don't use "Map Automatically": the form also sends `submittedAt` and `formMode`, and you get "unknown column name 'submittedAt'".)
4. **Execute step** opens a test form. Enter the example days, one at a time.
   - After you **Publish** the workflow, the form also has a fixed "production" link (`http://localhost:5678/form/…`) that works without pressing Execute.
- **Done when** the table shows the rows.
- Note: the form link (`localhost…`) only opens on **this computer** while n8n is running, not on a worker's phone. A phone-friendly form needs hosted n8n (Level 2).

**Example data (made up):**

| day | water | feed | dead | temp |
|---|---|---|---|---|
| 22 | 2150 | 1130 | 6 | 24 |
| 23 | 2210 | 1160 | 6 | 24 |
| 24 | 2285 | 1205 | 5 | 25 |
| 25 | 2340 | 1230 | 6 | 24 |
| 26 | 2415 | 1270 | 5 | 25 |
| 27 | 1985 | 1180 | 9 | 24 |

## Step 6 – The 3 checks (60 min)
1. After the Insert node, add **Data table** → **Get row(s)** → table `barn1_daily` → **Return All** on.
2. Add **Code** → **Code in JavaScript** (*Run Once for All Items* is the default). Click in the editor, Ctrl+A, Delete, and paste the code below. Read the comments: each line is one idea.
3. Enter **day 27** in the form.
- **Done when** the Code node shows `alert: true`, "17.8% lower than yesterday" and "15.4% lower than the 3-day average", and no deaths alert (9 is not more than 2 × 5.33 = 10.7).

```javascript
// 1. Take all saved days and sort them: day 22, 23, 24 ...
const rows = $input.all()
  .map(i => ({ day: Number(i.json.day), water: Number(i.json.water), dead: Number(i.json.dead) }))
  .sort((a, b) => a.day - b.day);

// 2. The checks need today + 3 earlier days
if (rows.length < 4) {
  const last = rows[rows.length - 1];
  return [{ json: { day: last ? last.day : '', alert: false, note: 'need 3 earlier days before the checks can run' } }];
}

// 3. Today, yesterday, and the 3 days before today
const today = rows[rows.length - 1];
const yesterday = rows[rows.length - 2];
const prev3 = rows.slice(-4, -1);
const avgWater = prev3.reduce((s, r) => s + r.water, 0) / 3;
const avgDead = prev3.reduce((s, r) => s + r.dead, 0) / 3;

// 4. Percent change (negative = less water)
const vsYesterday = (today.water / yesterday.water - 1) * 100;
const vsAverage = (today.water / avgWater - 1) * 100;

// 5. The 3 example rules (set real limits with your vet)
const alerts = [];
if (vsYesterday <= -10) alerts.push(`Water ${Math.abs(vsYesterday).toFixed(1)}% lower than yesterday (${yesterday.water} L)`);
if (vsAverage <= -10) alerts.push(`Water ${Math.abs(vsAverage).toFixed(1)}% lower than the 3-day average`);
if (today.dead > 2 * avgDead) alerts.push(`Deaths: ${today.dead} (more than 2x the 3-day average)`);

// 6. One result for the next node
return [{ json: { day: today.day, water: today.water, alert: alerts.length > 0, alertText: alerts.join('\n'), note: alerts.length ? '' : 'no alerts' } }];
```
*Version 2 (Dec 7): the "need 3 earlier days" answer now also returns the day, and every answer has a `note`, so the "saved" message can say why. Tested on the example data: days 22–24 → "need 3 earlier days"; days 25–26 → "no alerts"; day 27 → −17.8% and −15.4%, alert.*

## Step 7 – Send the alert or "saved" (30 min)
1. Add an **If** node: drag `alert` into the condition, then operator **Boolean → is true**.
2. **True** branch → Telegram **Send a text message**, renamed **Send alert**:
   ```
   ⚠️ Barn 1 – day {{ $json.day }} – alert
   {{ $json.alertText }}
   Please check now: water meter reading · filter · pressure regulator · drinker lines · barn temperature · feed lines
   If birds look unwell, talk to your vet.
   ```
3. **False** branch → Telegram, renamed **Send saved**: `Saved ✅ Day {{ $json.day }}: {{ $json.note }}`
   - Shortcut: open your reminder workflow, click its Telegram node, **Ctrl+C**, come back and **Ctrl+V**. The copy keeps your credential and chat ID, so you only change the text. n8n may ask "Copying this for an AI tool?" or "Pasting this from an AI tool?": click **Skip**.
   - The **Tidy up** button (bottom left, broom icon) lines the nodes up neatly.
4. **Publish** the workflow.
- **Done when** day 27 gives the alert on your phone.

## Step 8 – Test it before you trust it (30 min)
Run each test, then delete the test rows from the table (tick the rows → **Delete** → **Delete**).

| Test | What I entered (Dec 7) | What arrived |
|---|---|---|
| Normal day | day 28, water 2,050 | "Saved ✅ Day 28: no alerts" |
| Low water | day 29, water 1,740 (15% less than 2,050) | alert: 15.1% lower than yesterday, 19.1% lower than the 3-day average |
| Typing mistake | day 30, water 198 | alert: 88.6% / 89.7% lower. This is why the checklist starts with "water meter reading" |
| New flock | only 1–3 days in the table (days 22–24) | "Saved ✅ Day 22: need 3 earlier days before the checks can run", no crash |

Keep barn alarms. This is a helper, not an alarm system.

---

## Level 2 (after Level 1 works)
- **Replies inside Telegram** instead of the form. Needs an HTTPS address: a tunnel to your laptop, or hosted n8n.
- One table per barn or flock, plus a `flock` column.
- An **error workflow** that messages you if something fails.
- Hosting for real farms, so it doesn't depend on your laptop being on. 
- WhatsApp alerts (per-message cost).

## Sources
- n8n npm install: https://docs.n8n.io/deploy/host-n8n/install-options/install-with-npm (docs say 20.19–24.x; the n8n 2.50.7 package itself requires Node >= 24, checked Dec 6)
- n8n Academy: https://docs.n8n.io/learning-paths · https://learn.n8n.io/courses/course-v1:n8n+N8N101+2026H2/about
- Data tables (all plans incl. self-hosted from v1.113.1; Code node can't read them directly): https://docs.n8n.io/build/work-with-data/data-tables.md · https://community.n8n.io/t/data-tables-are-here/192256
- Telegram Trigger needs HTTPS: https://community.n8n.io/t/bad-request-bad-webhook-an-https-url-must-be-provided/117901

---
Questions or want help setting this up on your farm: agriworldx1@outlook.com · YouTube: youtube.com/@AgriworldX
