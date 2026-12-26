import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

/* The composer is not rendered in tests (no DOM), so the wiring of #1938 is
   checked in its source, as composerLineDiscount.test.ts does for the discount. */
const source = readFileSync(new URL('./InvoicesPageView.tsx', import.meta.url), 'utf8');

describe('a quantity or price below the minimum in the composer (#1938)', () => {
  it('leaves the line out of the bill totals', () => {
    expect(source).toMatch(/const totalLines = items\.flatMap\([\s\S]{0,200}?if \(lineBelowMinimum\(item\)\) return \[\];/);
  });

  it('shows 0 as the line amount', () => {
    expect(source).toMatch(/const lineTotal = lineBelowMinimum\(item\) \? 0 : computeLineTotal\(/);
  });

  it('checks both boxes as they are left', () => {
    expect(source).toMatch(/id=\{`invoice-quantity-\$\{item\.id\}`\}[\s\S]{0,1200}?onBlur=\{checkLeftField\}/);
    expect(source).toMatch(/id=\{`invoice-price-\$\{item\.id\}`\}[\s\S]{0,1200}?onBlur=\{checkLeftField\}/);
  });

  it('holds the message until a press has ended, so it cannot move the button under the pointer', () => {
    expect(source).toMatch(/function checkLeftField\([\s\S]{0,200}?runAfterPress\(/);
  });

  it('keeps these messages out of the strip by the save button', () => {
    expect(source).toMatch(/if \(kind && !fieldErrors\.leftIds\.has\(lineFieldId\(field, item\.id\)\)\)/);
  });
});
