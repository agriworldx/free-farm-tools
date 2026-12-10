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
