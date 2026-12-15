import fs from 'node:fs';

const DATA_URL = new URL('../data/benchmarks-v1.3.1.json', import.meta.url);
export const BENCHMARKS = JSON.parse(fs.readFileSync(DATA_URL, 'utf8'));

export function getHeadlineSummary() {
  const pm = BENCHMARKS.pmExitStudy;
  const tr = BENCHMARKS.transparencyStudy;
  return {
    releaseVersion: BENCHMARKS.releaseVersion,
    revalidatedAt: BENCHMARKS.revalidatedAt,
    agenciesAudited: pm.includedAgencies,
    operatorsAudited: tr.readableSites,
    suburbsIndexed: BENCHMARKS.geography.suburbs.length,
    pricingBandsAudIncGst: BENCHMARKS.pricingBandsAudIncGst,
    pmHighlights: {
      omitForm14aPct: pm.totals.genericChecklistWithoutForm14aPct,
      omit3DayRulePct: pm.totals.omits3DayRulePct,
      carpetMentionedPct: pm.totals.carpetMentionedPct,
      carpetBlanketAllLeasesPct: pm.totals.carpetBlanketAllLeasesPct,
      petFleaCertPct: pm.totals.requiresPestFleaCertPct,
      mentionsFairWearPct: pm.totals.mentionsFairWearPct,
      preferredCleanerPanelPct: pm.totals.promotesPreferredCleanerPct,
      openTenantChoicePct: pm.totals.notesOpenTenantChoicePct,
    },
    transparencyHighlights: {
      omitUpfrontFullPricePct: tr.totals.noFullBondPricePct,
      quoteOnlyPct: tr.totals.quoteOnlyPct,
      teaserOnlyPct: tr.totals.publishesTeaserPricingOnlyPct,
      omitGstClarityPct: 100 - tr.totals.disclosesGstPct,
      guaranteeWithoutWindowPct: tr.totals.guaranteeClaimersWithoutWindowPct,
      citesForm14aPct: tr.totals.citesForm14aExplicitPct,
      publishesAbnPct: tr.totals.publishesAbnPct,
    },
  };
}

export function filterAgencies({ carpetMode, citesForm14a, discloses3DayRule } = {}) {
  return BENCHMARKS.pmExitStudy.agencies.filter((a) => {
    if (carpetMode && a.carpetMode !== carpetMode) return false;
    if (typeof citesForm14a === 'boolean' && a.citesForm14a !== citesForm14a) return false;
    if (typeof discloses3DayRule === 'boolean' && a.discloses3DayRule !== discloses3DayRule) return false;
    return true;
  });
}

export function filterOperators({ publishesFullBondPricing, disclosesGst, publishesAbn } = {}) {
  return BENCHMARKS.transparencyStudy.operators.filter((o) => {
    if (typeof publishesFullBondPricing === 'boolean' && o.publishesFullBondPricing !== publishesFullBondPricing) return false;
    if (typeof disclosesGst === 'boolean' && o.disclosesGst !== disclosesGst) return false;
    if (typeof publishesAbn === 'boolean' && o.publishesAbn !== publishesAbn) return false;
    return true;
  });
}

export function getSuburbsByRegion(region) {
  if (!region) return BENCHMARKS.geography.suburbs;
  const r = String(region).toLowerCase();
  return BENCHMARKS.geography.suburbs.filter((s) => s.region.toLowerCase() === r);
}
