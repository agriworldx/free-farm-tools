# Barn jobs + feed left, every morning on your phone (n8n)
*From the AgriWorldX video on barn jobs and feed left (YouTube: @AgriworldX). Every step was run on n8n Cloud in December 2026. Example farm, example flock, made-up numbers.*

Every morning at 7:30 the barn gets one Telegram message: today's and tomorrow's jobs, how much feed is left in the bins, and "time to order feed" when it gets low.

**Files in this folder** (no token, no chat ID inside):
- `barn1_tasks.csv`: 9 example jobs with a date (Dec 10–23, 2026): feed bins, water lines, drinker and feeder height, weekly weighing, water filter, alarms and fans. One row is "Vaccination day planned by your vet": a date reminder only. **Follow your vet's plan.**
- `barn1_feed.csv`: one example bin check (flock day 27, 6,370 kg in the bins).
- `barn1_tasks_feed_workflow.json`: the workflow. Every day 7:30 → Tasks → Feed bins → Daily records → Morning plan (code) → Send plan (Telegram).

It also reads `barn1_daily` (one row per day with the feed used), the table from the `n8n-water-alert` and `n8n-telegram-replies` folders. If a day is saved twice, the code counts it once (the last row saved).

## How feed left is worked out
- Feed left = the newest bin check − the feed used on the days after it.
- Days left = feed left ÷ the average of the last 3 days.
- If days left ≤ delivery days + safety days, the message says "Time to order feed". Otherwise: "Feed is OK for now."
- Example: 6,370 − (1,190 + 1,170) = 4,010 kg; (1,180 + 1,190 + 1,170) ÷ 3 = 1,180 kg/day; 4,010 ÷ 1,180 = 3.4 days; 3.4 ≤ 2 + 2 → order feed.

## Steps
1. **Jobs table:** Data tables → **Create data table** → name it `barn1_tasks` → **Import CSV** → drop in the file. n8n reads `date` as a date and time: **change it to String**, so the date stays exactly as written. Then **Create**.
2. **Feed bins table:** the same with `barn1_feed.csv` (name it `barn1_feed`; both columns are numbers).
3. **Import the workflow:** **+** → **New workflow** → **⋯** → **Import JSON** → `barn1_tasks_feed_workflow.json`. If n8n asks about an AI tool, click **Skip**. Check that the Telegram login is yours.
   - **Tasks**: pick `barn1_tasks` ("Always output data" is on, so a day with no jobs says "nothing planned").
   - **Feed bins**: pick `barn1_feed`. **Daily records**: pick `barn1_daily` (both "Execute once").
   - **Send plan**: replace `PASTE_YOUR_CHAT_ID` with your chat ID.
   - **Morning plan**: change the two lines at the top: `DELIVERY_DAYS` (days from ordering feed to delivery) and `SAFETY_DAYS`.
4. **Test:** click **Execute** (this sends the message). To test without sending, open **Morning plan** and click **Execute step**.
5. **Publish.** It runs every morning at 7:30 (your n8n time zone).
6. **Every day:** add jobs with **Add Row** (one job per row). After a bin check or a delivery, add a row to `barn1_feed`: the flock day and the kg in the bins.

## Good to know
- **Feed left is an estimate** from your own numbers. Look at the bins before you order, and ask your feed mill how long delivery really takes.
- **Runs:** once a day ≈ 30 runs a month. The data is stored on n8n's servers. After the free trial, n8n Cloud needs a paid plan. Check n8n.io for current plans.
- **Privacy:** keep the bot token and the chat ID private.
- **Flock health:** for anything about the birds' health, talk to your vet or nutritionist.

Need AI automation for your farm? Send us a message on Instagram: **@agriworldx1** · YouTube: **@AgriworldX** · agriworldx1@outlook.com
