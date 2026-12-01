import type { FullResult, Reporter, TestCase, TestResult } from '@playwright/test/reporter';
import ExcelJS from 'exceljs';
import * as path from 'path';

interface Options {
  input: string;
  output: string;
}
interface Outcome {
  actual: string;
  status: 'Pass' | 'Fail';
  remarks: string;
}

const stripAnsi = (s: string) => s.replace(/\u001b\[[0-9;]*m/g, '');

/**
 * Custom reporter: after the run, fills Actual Result / Status / Remarks in the
 * Excel sheet. A test is matched to its row by its title == Test Case ID.
 */
export default class ExcelReporter implements Reporter {
  private outcomes = new Map<string, Outcome>();
  constructor(private options: Options) {}

  onTestEnd(test: TestCase, result: TestResult): void {
    if (result.status === 'skipped') return;
    const id = test.title.trim();
    const notes = test.annotations
      .filter((a) => a.type === 'actual')
      .map((a) => a.description)
      .join(' | ');
    const secs = (result.duration / 1000).toFixed(1);

    if (result.status === 'passed') {
      this.outcomes.set(id, {
        actual: notes || 'Behaved as described in the Expected Result.',
        status: 'Pass',
        remarks: `Automated with Playwright (Chromium). Duration ${secs}s.` +
          (result.retry ? ` Passed on retry #${result.retry}.` : ''),
      });
    } else {
      const err = stripAnsi(result.error?.message ?? 'Unknown failure').split('\n').slice(0, 6).join(' ').slice(0, 450);
      this.outcomes.set(id, {
        actual: `${notes ? notes + ' | ' : ''}Assertion failed: ${err}`,
        status: 'Fail',
        remarks: `Failed after ${result.retry + 1} attempt(s). Check reports/html (trace/screenshot) to confirm whether it is an application defect or a locator/data issue.`,
      });
    }
  }

  async onEnd(_result: FullResult): Promise<void> {
    const input = path.resolve(process.cwd(), this.options.input);
    const output = path.resolve(process.cwd(), this.options.output);
    try {
      const wb = new ExcelJS.Workbook();
      await wb.xlsx.readFile(input);
      const ws = wb.getWorksheet('Test Cases') ?? wb.worksheets[0];

      ws.eachRow((row, rowNumber) => {
        if (rowNumber === 1) return;
        const id = String(row.getCell(1).value ?? '').trim();
        const outcome = this.outcomes.get(id);
        if (!outcome) return;
        row.getCell(8).value = outcome.actual;
        row.getCell(9).value = outcome.status;
        row.getCell(10).value = outcome.remarks;
        row.getCell(9).font = { bold: true, color: { argb: outcome.status === 'Pass' ? 'FF2E7D32' : 'FFC62828' } };
        [8, 9, 10].forEach((c) => {
          row.getCell(c).alignment = { wrapText: true, vertical: 'top' };
        });
      });

      await wb.xlsx.writeFile(output);
      const pass = [...this.outcomes.values()].filter((o) => o.status === 'Pass').length;
      console.log(`\n[ExcelReporter] ${this.outcomes.size} results written -> ${this.options.output} (Pass: ${pass}, Fail: ${this.outcomes.size - pass})`);
    } catch (e) {
      console.error('[ExcelReporter] Could not update the Excel file (is it open in Excel?):', e);
    }
  }
}
