# Daily flock records on your phone, ready for audit day (n8n)
*From the AgriWorldX video "Chicken Farm Flock Records on Your Phone: Mortality, Water Meter, Deviations". Every step was run on n8n Cloud in December 2026. Example farm, example flock, made-up numbers.*

**This is not an official tool.** In Canada, chicken farms follow the on-farm food safety program of Chicken Farmers of Canada. Its manual says farmers can use the program's forms, or another format that has all the same information. Read your own manual, and check with your auditor that your version covers everything. Keep the records for as long as the program asks. **Keep your barn alarms: this is a record, not an alarm.**

**Files in this folder** (no token, no chat ID, no form link inside):
- `barn1_limits.csv`: example limits by flock age (temperature, humidity, highest mortality % per day). **Replace them with the limits from your own farm's standard procedures.**
- `barn1_flock_records.csv`: an example flock (10,000 birds placed Nov 12, 2026), AM + PM checks for days 1–28.
- `barn1_deviations.csv`: one example deviation (day 9, power off 20 minutes in a storm).
- `barn1_daily_records_workflow.json`: the daily check form. It saves each check, works out the flock age, the water litres since the last meter reading and today's mortality %, compares the readings with your limits, saves any deviation and sends you a Telegram message.
- `barn1_pm_reminder_workflow.json`: every day at 7 PM, a Telegram reminder if today's AM or PM check is missing.
- `barn1_records_file_workflow.json`: a small form (whole flock or last 7 days). The bot sends two CSV files to Telegram: the daily records and the deviation record. Days with no checks show MISSING.

## Before you start
You need n8n online (n8n Cloud or your own server with HTTPS), your Telegram bot and your chat ID, and a "Basic Auth" login for your forms. The earlier videos and the `n8n-water-alert` and `n8n-telegram-replies` folders show how.

## Steps
1. **Three data tables:** Data tables → **Create data table** → name it `barn1_limits` → **Import CSV** → drop in the file → Create. Do the same for `barn1_flock_records` and `barn1_deviations`. n8n reads the `date` column as a date: **change it to String** in both tables, so the date is saved exactly as written.
2. **Daily check form:** **+** → **New workflow** → **⋯** → **Import JSON** → `barn1_daily_records_workflow.json`. If n8n asks about an AI tool, click **Skip**.
   - Pick a table in the four table steps:
     - **Flock records** and **Save the record**: `barn1_flock_records`.
     - **Limits**: `barn1_limits`.
     - **Save deviation**: `barn1_deviations`.
     - If you see "Columns are outdated", click refresh.
   - **Daily check form** → Authentication → **Basic Auth** → your form login.
   - **Tell the owner** → replace `PASTE_YOUR_CHAT_ID` with your chat ID.
   - **Check the record** → change the two lines at the top for each flock: `PLACEMENT_DATE` and `BIRDS_PLACED`.
   - Test with **Execute** and the test form. When it works, **Publish**.
3. **7 PM reminder:** import `barn1_pm_reminder_workflow.json`.
   - Pick `barn1_flock_records` in **Flock records**.
   - Paste your chat ID in **Send reminder**.
   - **Publish**.
4. **Records file:** import `barn1_records_file_workflow.json`.
   - Pick `barn1_flock_records` in **Flock records** and `barn1_deviations` in **Deviations**.
   - Paste your chat ID in **Send daily records** and **Send deviations**.
   - Set **Basic Auth** on the form.
   - **Publish**.
   - The simple way also works: in any data table, **⋯** → **Download CSV**.

## Good to know
- **An empty number box on an n8n form arrives as 0.** The code treats 0 in the temperature, humidity and water-meter boxes as empty. A 0 for mortality or culls still counts.
- **The water is "since the last reading".** If a day is missed, the next reading covers more than one day, and the records file shows the missed days as MISSING.
- **Runs:** each form check or reminder is one run. Two checks and one reminder a day is about 90 runs a month, plus a records file now and then.
- **Where the data is kept:** the records are stored on n8n's servers. After the free trial, n8n Cloud needs a paid plan. Check n8n.io for current plans.
- **Privacy:** keep the bot token, the chat ID and your form links private.
- **Flock health:** if birds look unwell, talk to your vet.

Need AI automation for your farm? Send us a message on Instagram: **@agriworldx1** · YouTube: **@AgriworldX** · agriworldx1@outlook.com
