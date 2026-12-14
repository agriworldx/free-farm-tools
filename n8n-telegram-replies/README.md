# Send the morning barn numbers by replying in Telegram (n8n)
*From the AgriWorldX video "Send Daily Barn Numbers in Telegram, Get a Water Alert (n8n Tutorial)". Every step was run on n8n Cloud in December 2026. Example farm, made-up numbers.*

**Update, Dec 14, 2026:** if you send a day that's already saved (for example, the example numbers again), the bot now replaces that day's row instead of adding a second one, and the checks look at the day you just sent. That step is now called **Insert or update row**; in the video it's called Insert row.

**This is a helper, not an alarm system. Keep your barn alarms. The limits are examples: set real limits with your vet or nutritionist.**

**Before you start:** do the two earlier videos first. You need n8n online (n8n Cloud or your own server with HTTPS), the `barn1_daily` data table, your Telegram bot and your chat ID. Free files for those are in the `n8n-water-alert` folder.

**Files in this folder** (no token, no chat ID, no form link inside):
- `barn1_telegram_numbers_workflow.json`: the worker replies "day water feed dead temp", and the bot saves the day and checks the water.
- `barn1_morning_reminder_workflow.json`: the 8:30 message, now asking for a reply, with the form link kept as a backup.

## How it works
1. **Telegram message** (Telegram Trigger): receives each message sent to your bot.
2. **Only my barn chat**: lets through only messages from your chat ID. Messages from other chats stop here: nothing is saved and the bot doesn't answer.
3. **Read the 5 numbers** (Code): splits "28 2050 1190 6 24" at the spaces (commas work too).
4. **5 numbers?**: if there are exactly 5 numbers, the day is saved. If not, **Send help** answers with the right order and an example, and nothing is saved.
5. **Insert or update row → Get row(s) → 3 checks → Alert?**: saves the day (a day that's already in the table is replaced, not added twice), then checks the day you just sent against the day before and the 3 days before it. The bot answers in the same chat with an alert, or with "Saved ✅ Day 28: no alerts".

## Steps
1. Click **+** → **New workflow** → **⋯** → **Import JSON** → pick `barn1_telegram_numbers_workflow.json`. If n8n asks "Importing this from an AI tool?", click **Skip**.
2. n8n adds your saved Telegram login. Check that it's the right one.
3. Open **Insert or update row** and **Get row(s)**, and choose your table `barn1_daily`. If you see "Columns are outdated", click the refresh icon.
4. Open **Only my barn chat**:
   - Replace `PASTE_YOUR_CHAT_ID` with your chat ID.
   - Check that **Convert types where required** is **on**. Telegram sends the chat ID as a number, and the box holds text.
5. Click **Publish**.
   - n8n says the workflow will now listen for events from Telegram.
   - **Note:** Telegram delivers a bot's messages either to n8n or to the getUpdates address, not both. While this workflow is published, `getUpdates` shows nothing. Get your chat ID first. If you need getUpdates again, unpublish this workflow first.
6. Open your **Barn 1 morning reminder**, and change the text in its Telegram step, or import `barn1_morning_reminder_workflow.json`. Replace `PASTE_YOUR_CHAT_ID` with your chat ID and `PASTE_YOUR_FORM_LINK` with your form's Production URL. Click **Execute** once to test, then **Publish**.
7. **Test on your phone:**
   - Reply `28 2050 1190 6 24` → "Saved ✅ Day 28: no alerts". If day 28 is already in your table, its row is replaced.
   - Then reply `29 1740 1170 7 25` → an alert: water 15.1% lower than yesterday, and 19.1% lower than the 3-day average.
   - Then send `hello` → the help message, and nothing is saved.

## Good to know
- Each message is one run (execution). One reminder and one reply a day is about 60 runs a month, plus any wrong messages.
- A wrong number? Fix that row in the data table.
- Keep the bot token and the chat ID private. Never show them in a video or a screenshot.
- If birds look unwell, talk to your vet.

Need AI automation for your farm? Send us a message on Instagram: **@agriworldx1** · YouTube: **@AgriworldX** · agriworldx1@outlook.com
