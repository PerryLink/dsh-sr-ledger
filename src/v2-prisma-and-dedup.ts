export interface PrismaFlowCounts {
  identified: number;
  duplicatesRemoved: number;
  screened: number;
  excluded: number;
  assessedForEligibility: number;
  included: number;
}

/**
 * Builds structured PRISMA 2020 flowchart data plus a lightweight preview SVG
 * (zero external rendering deps).
 */
export function buildPrisma2020PreviewSvg(counts: PrismaFlowCounts): {
  counts: PrismaFlowCounts;
  svg: string;
} {
  const svg = [
    '<svg xmlns="http://www.w3.org/2000/svg" width="520" height="260" viewBox="0 0 520 260">',
    `  <rect x="20" y="10" width="220" height="44" fill="#eef4ff" stroke="#2b579a"/><text x="30" y="37" font-size="13">Identified: ${counts.identified}</text>`,
    `  <rect x="280" y="10" width="220" height="44" fill="#fff4e5" stroke="#b45309"/><text x="290" y="37" font-size="13">Duplicates removed: ${counts.duplicatesRemoved}</text>`,
    `  <rect x="20" y="74" width="220" height="44" fill="#eef4ff" stroke="#2b579a"/><text x="30" y="101" font-size="13">Screened: ${counts.screened}</text>`,
    `  <rect x="280" y="74" width="220" height="44" fill="#fef2f2" stroke="#b91c1c"/><text x="290" y="101" font-size="13">Excluded: ${counts.excluded}</text>`,
    `  <rect x="20" y="138" width="220" height="44" fill="#eef4ff" stroke="#2b579a"/><text x="30" y="165" font-size="13">Eligibility: ${counts.assessedForEligibility}</text>`,
    `  <rect x="20" y="202" width="220" height="44" fill="#ecfdf5" stroke="#047857"/><text x="30" y="229" font-size="13">Included: ${counts.included}</text>`,
    '</svg>',
  ].join('\n');
  return { counts, svg };
}

/**
 * Fast O(n) DOI/PMID + normalized-title deduplicator for large RIS/PubMed imports.
 */
export function deduplicateSrRecordsFast<T extends { id: string; doi?: string; pmid?: string; title: string }>(
  records: readonly T[],
): { unique: T[]; duplicateIds: string[] } {
  const seenDoi = new Set<string>();
  const seenPmid = new Set<string>();
  const seenTitle = new Set<string>();
  const unique: T[] = [];
  const duplicateIds: string[] = [];

  for (const r of records) {
    const doi = r.doi?.toLowerCase().trim();
    const pmid = r.pmid?.trim();
    const normTitle = r.title.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff]+/g, '');

    if ((doi && seenDoi.has(doi)) || (pmid && seenPmid.has(pmid)) || (normTitle && seenTitle.has(normTitle))) {
      duplicateIds.push(r.id);
      continue;
    }
    if (doi) seenDoi.add(doi);
    if (pmid) seenPmid.add(pmid);
    if (normTitle) seenTitle.add(normTitle);
    unique.push(r);
  }
  return { unique, duplicateIds };
}
