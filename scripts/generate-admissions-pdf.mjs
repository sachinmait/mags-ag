import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const root = process.cwd();
const admissions = JSON.parse(fs.readFileSync(path.join(root, 'src/data/admissions.json'), 'utf8'));
const school = JSON.parse(fs.readFileSync(path.join(root, 'src/data/school.json'), 'utf8'));
const logoB64 = fs.readFileSync(path.join(root, 'public/images/logo.png')).toString('base64');

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>
  @page { size: A4; margin: 10mm 12mm; }
  body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    color: #1D111A;
    background: #FFFFFF;
    margin: 0;
    font-size: 8.8pt;
    line-height: 1.42;
  }
  .masthead {
    background: linear-gradient(135deg, #170E19 0%, #54232E 100%);
    color: #F8F3E9;
    padding: 13px 18px;
    border-radius: 9px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
    border-bottom: 3px solid #C79B56;
    margin-bottom: 11px;
  }
  .brand { display: flex; align-items: center; gap: 11px; }
  .logo-box { background: #F8F3E9; padding: 4px; border-radius: 7px; width: 42px; height: 42px; display:flex; align-items:center; justify-content:center; }
  .logo-box img { width: 100%; height: 100%; object-fit: contain; }
  h1 { margin: 0; font-family: Georgia, serif; font-size: 15.5pt; font-weight: 600; color: #F8F3E9; }
  .motto { color: #EAC180; font-size: 8.4pt; margin-top: 2px; }
  .session-pill { background: #EAC180; color: #170E19; font-weight: 700; padding: 5px 11px; border-radius: 999px; font-size: 8.4pt; white-space: nowrap; }
  h2 {
    font-family: Georgia, serif;
    font-size: 10.8pt;
    color: #54232E;
    border-bottom: 1px solid #C79B56;
    padding-bottom: 2px;
    margin: 10px 0 6px;
  }
  table { width: 100%; border-collapse: collapse; margin: 4px 0 7px; font-size: 8.3pt; }
  th { background: #54232E; color: #F8F3E9; text-align: left; padding: 5px 8px; font-weight: 600; }
  td { border: 1px solid #E2D8C8; padding: 4.5px 8px; }
  tr:nth-child(even) td { background: #F8F3E9; }
  ul, ol { margin: 3px 0 6px; padding-left: 16px; }
  li { margin-bottom: 2px; }
  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .note-box { background: #F8F3E9; border-left: 3px solid #54232E; padding: 7px 11px; border-radius: 4px; font-size: 8.2pt; margin-top: 7px; }
  .footer { margin-top: 10px; padding-top: 6px; border-top: 1px solid #C79B56; font-size: 7.9pt; color: #523E47; display: flex; justify-content: space-between; }
</style>
</head>
<body>
  <div class="masthead">
    <div class="brand">
      <div class="logo-box"><img src="data:image/png;base64,${logoB64}" alt="MAGS Logo" /></div>
      <div>
        <h1>Maharaja Agrasen Global School</h1>
        <div class="motto">आत्म दीपो भवः — Be your own light · Sector-22, Rohini, Delhi – 110086</div>
      </div>
    </div>
    <div class="session-pill">ADMISSIONS 2027–28</div>
  </div>

  <p style="margin:0 0 10px;">${admissions.intro}</p>

  <div class="grid-2">
    <div>
      <h2>1. Age Eligibility (as on 31 March)</h2>
      <table>
        <thead><tr><th>Class</th><th>Age Criteria</th></tr></thead>
        <tbody>
          ${admissions.ageCriteria.map((c) => `<tr><td><strong>${c.className}</strong></td><td>${c.age}</td></tr>`).join('')}
        </tbody>
      </table>
      <p style="font-size:8.4pt; color:#523E47; margin:0;">${admissions.ageNote}</p>
    </div>

    <div>
      <h2>2. 100-Point Admission System</h2>
      <table>
        <thead><tr><th>Parameter</th><th>Points</th></tr></thead>
        <tbody>
          ${admissions.pointSystem.distanceBands.map((b) => `<tr><td>Distance: ${b.label}</td><td><strong>${b.points}</strong></td></tr>`).join('')}
          ${admissions.pointSystem.additionalCriteria.map((a) => `<tr><td>${a.label}</td><td><strong>${a.points}</strong></td></tr>`).join('')}
        </tbody>
      </table>
      <p style="font-size:8.4pt; color:#523E47; margin:0;"><strong>Tie-breaking:</strong> ${admissions.pointSystem.tieBreaking}</p>
    </div>
  </div>

  <h2>3. Seat Allocation &amp; DoE Guidelines</h2>
  <p style="margin:0 0 6px;"><strong>EWS / DG / CWSN Reservation:</strong> ${admissions.reservation.ewsDetail} ${admissions.reservation.generalDetail}</p>
  <p style="margin:0 0 4px;"><strong>Practices Not Permitted at Entry Level (DoE NCT of Delhi):</strong></p>
  <ul>
    ${admissions.prohibitedPractices.map((r) => `<li>${r}</li>`).join('')}
  </ul>

  <div class="grid-2">
    <div>
      <h2>4. Indicative Dates (2027–28)</h2>
      <table>
        <thead><tr><th>Activity</th><th>Indicative Date</th></tr></thead>
        <tbody>
          ${admissions.importantDates.map((d) => `<tr><td>${d.activity}</td><td><strong>${d.date}</strong></td></tr>`).join('')}
        </tbody>
      </table>
    </div>
    <div>
      <h2>5. Documents Required</h2>
      <ul>
        ${admissions.documentsRequired.map((d) => `<li><strong>${d.title}:</strong> ${d.detail}</li>`).join('')}
      </ul>
      <p style="font-size:8.4pt; color:#523E47; margin:0;"><em>${admissions.documentsNote}</em></p>
    </div>
  </div>

  <div class="note-box">
    <strong>Application &amp; Registration:</strong> Visit the official website (https://mags.school) or school office (${school.contact.hours}) to submit accurate details and supporting documents, retain your acknowledgement receipt, and follow official admission lists. Submission of an application does not guarantee admission; admission is subject to eligibility, seat availability and applicable DoE rules.
  </div>

  <div class="footer">
    <span>1, Lakhi Ram Park, Opp. Sector-22, Rohini, Delhi – 110086</span>
    <span>Tel: +91 89206 65645 · 011-8448186948 · https://mags.school</span>
  </div>
</body>
</html>`;

// Auto-discover Playwright cached chromium if bundled version differs slightly
function findExecutable() {
  const cacheDir = path.join(process.env.HOME || '', 'Library/Caches/ms-playwright');
  if (fs.existsSync(cacheDir)) {
    const dirs = fs.readdirSync(cacheDir).filter((d) => d.startsWith('chromium-') && !d.includes('headless'));
    for (const d of dirs.sort().reverse()) {
      const candidates = [
        path.join(cacheDir, d, 'chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing'),
        path.join(cacheDir, d, 'chrome-mac/Chromium.app/Contents/MacOS/Chromium'),
      ];
      for (const c of candidates) {
        if (fs.existsSync(c)) return c;
      }
    }
  }
  return undefined;
}

const executablePath = findExecutable();
const browser = await chromium.launch({
  headless: true,
  ...(executablePath ? { executablePath } : {}),
});
const page = await browser.newPage();
await page.setContent(html, { waitUntil: 'networkidle' });
const outPath = path.join(root, 'public/downloads/MAGS_Admissions_2027-28_Guidelines.pdf');
await page.pdf({ path: outPath, format: 'A4', printBackground: true });
await browser.close();
console.log('Generated authoritative PDF:', outPath, fs.statSync(outPath).size, 'bytes');
