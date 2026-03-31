import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';

export function generateSummary(data) {
  const now = new Date().toISOString().replace(/[:.]/g, '-');

  return {
    [`reports/summary-${now}.json`]: JSON.stringify(data, null, 2),
    [`reports/report-${now}.html`]: htmlReport(data),
  };
}