# Weekly flock report on your phone every Monday (n8n)
*From the AgriWorldX video on the Monday flock report (YouTube: @AgriworldX). Every step was run on n8n Cloud in December 2026. Example farm, example flock, made-up numbers.*

Every Monday at 7:00 the barn owner gets one Telegram message: last week's water, feed and deaths, water:feed, the latest weighing against the breed target, and the FCR so far. If the flock is more than 5% behind target, the message warns you.

**Files in this folder** (no token, no chat ID inside):
- `weekly_weights.csv`: 4 example weighings (flock days 7, 14, 21, 28): birds alive, average weight (g), target weight (g) and total feed since placement (kg). The targets are example values from a breed's official performance objectives: **use the official guide for your own breed.**
- `barn1_monday_report_workflow.json`: the workflow. Every Monday 7:00 → Daily records → Weekly weights → Weekly summary (code) → Send report (Telegram).

It also reads `barn1_daily` (one row per day: day, water, feed, dead, temp), the table from the `n8n-water-alert` and `n8n-telegram-replies` folders.

## What the report works out
- **Last 7 days:** the sum of water, feed and deaths over the 7 newest days in `barn1_daily`, and water ÷ feed (litres per kg).
- **Weight vs target:** (average weight ÷ target − 1) × 100, from the newest weighing.
- **FCR so far:** total feed (kg) × 1,000 ÷ (birds alive × average weight in g).
- Example (day 28): water 15,025 L, feed 8,405 kg, water:feed 1.79, deaths 44; 1,519 ÷ 1,616 − 1 = −6.0% → warning; 19,360,000 ÷ (9,740 × 1,519) = 1.31.

## Steps
1. **Weekly weights table:** Data tables → **Create data table** → name it `barn1_weekly` → **Import CSV** → drop in `weekly_weights.csv` (5 columns, 4 rows, all Number) → **Create**.
2. **Import the workflow:** **+** → **New workflow** → **⋯** → **Import JSON** → `barn1_monday_report_workflow.json`. If n8n asks about an AI tool, click **Skip**. Check that the Telegram login is yours.
   - **Daily records**: pick `barn1_daily` ("Return All" is on).
   - **Weekly weights**: pick `barn1_weekly` ("Execute once" is on: without it, the step would run once for every daily record).
   - **Send report**: replace `PASTE_YOUR_CHAT_ID` with your chat ID.
   - **Every Monday 7:00**: change the day and the hour to fit your farm.
   - **Weekly summary**: to use a different warning limit, change the `-5` in `const behind = gap <= -5;`.
3. **Test:** click **Execute** (this sends the message).
4. **Publish.** It runs every Monday at 7:00 (your n8n time zone).
5. **Every week:** after each weighing, add one row to `barn1_weekly`: flock day, birds alive, average weight, target for that day (from your breed's guide) and total feed so far. How to weigh correctly: at least 100 birds or 1% of the flock, from 3 or more spots, same scale, same time of day.

## Good to know
- **The report is only as good as the numbers that go in:** one row per day in `barn1_daily`, and a careful weighing.
- **FCR here** uses only the birds alive on the weighing day. The weight of birds that died is not counted, so it reads a little higher than a mortality-corrected FCR.
- **Breed targets** assume good management and conditions: a guide, not a judgment.
- **More than one barn:** duplicate the workflow and give each barn its own tables (a suggestion; not filmed in the video).
- **Runs:** once a week ≈ 4–5 runs a month. The data is stored on n8n's servers. After the free trial, n8n Cloud needs a paid plan. Check n8n.io for current plans.
- **Privacy:** keep the bot token and the chat ID private.
- **Flock health:** if the flock stays behind target, talk to your vet or nutritionist.

Need AI automation for your farm? Send us a message on Instagram: **@agriworldx1** · YouTube: **@AgriworldX** · agriworldx1@outlook.com
