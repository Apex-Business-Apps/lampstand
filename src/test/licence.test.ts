import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (path: string) => fs.readFileSync(path, 'utf8');

describe('what the project says about its licence', () => {
  it('ships the whole AGPL, unaltered', () => {
    const licence = read('LICENSE');
    expect(licence).toContain('GNU AFFERO GENERAL PUBLIC LICENSE');
    expect(licence).toContain('13. Remote Network Interaction');
    expect(licence).toContain('END OF TERMS AND CONDITIONS');
    expect(licence.split('\n').length).toBeGreaterThan(650);
    expect(JSON.parse(read('package.json')).license).toBe('AGPL-3.0-only');
  });

  it('says the same thing everywhere', () => {
    const pages = ['CompanyPage', 'LegalPage', 'TermsPage', 'MarketingPage'].map((p) => read(`src/pages/${p}.tsx`));
    for (const text of [...pages, read('README.md'), read('index.html')]) {
      expect(text).not.toMatch(/proprietary software|reverse-engineer/i);
    }
  });

  it('names only what the repository really holds', () => {
    const paths = [...read('NOTICE.md').matchAll(/`([\w./-]+)`/g)].map((m) => m[1]);
    expect(paths.length).toBeGreaterThan(12);
    // Asked of git, because a folder can sit on one machine without being in the repository.
    for (const path of paths) expect(execFileSync('git', ['ls-files', path]).length, path).toBeGreaterThan(0);
  });
});
