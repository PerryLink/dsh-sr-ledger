import { describe, expect, it } from 'vitest';
import {
  buildPrisma2020PreviewSvg,
  deduplicateSrRecordsFast,
} from '../src/v2-prisma-and-dedup.js';

describe('dsh-sr-ledger v2 PRISMA SVG preview and fast dedup', () => {
  it('renders a lightweight PRISMA 2020 preview SVG with exact counts', () => {
    const out = buildPrisma2020PreviewSvg({
      identified: 1200,
      duplicatesRemoved: 300,
      screened: 900,
      excluded: 850,
      assessedForEligibility: 50,
      included: 18,
    });
    expect(out.svg).toContain('Identified: 1200');
    expect(out.svg).toContain('Included: 18');
  });

  it('deduplicates records in O(n) by DOI, PMID, or normalized title', () => {
    const res = deduplicateSrRecordsFast([
      { id: '1', doi: '10.1000/a', title: 'Alpha Study' },
      { id: '2', doi: '10.1000/A', title: 'Alpha Study Copy' },
      { id: '3', pmid: '12345', title: 'Beta Study' },
      { id: '4', title: 'beta study!' },
    ]);
    expect(res.unique.map((r) => r.id)).toEqual(['1', '3']);
    expect(res.duplicateIds).toEqual(['2', '4']);
  });
});
