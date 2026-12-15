#!/usr/bin/env node
import {
  BENCHMARKS,
  getHeadlineSummary,
  filterAgencies,
  filterOperators,
  getSuburbsByRegion,
} from '../src/index.js';

const args = process.argv.slice(2);
if (args.includes('--help') || args.includes('-h')) {
  console.log(`brisbane-tenancy-benchmarks v1.0.0
Open CC-BY-4.0 / MIT empirical datasets for 2026 Greater Brisbane bond cleaning and Queensland RTA Form 14a exit inspections (42 QLD agencies, 72 operators, 29 suburbs).

Usage:
  brisbane-tenancy-benchmarks --summary [--json]
  brisbane-tenancy-benchmarks --agencies [--blanket-carpet] [--json]
  brisbane-tenancy-benchmarks --cleaners [--abn-only] [--json]
  brisbane-tenancy-benchmarks --suburbs [--region northside|southside|west|inner|east|moreton] [--json]

Interactive dashboards: https://bondcleanbrisbane.com/brisbane-property-manager-exit-inspection-study-2026/`);
  process.exit(0);
}

const getArg = (flag) => {
  const i = args.indexOf(flag);
  return i > -1 && args[i + 1] ? args[i + 1] : null;
};

if (args.includes('--agencies')) {
  const rows = args.includes('--blanket-carpet')
    ? filterAgencies({ carpetMode: 'blanket_all_leases' })
    : BENCHMARKS.pmExitStudy.agencies;
  if (args.includes('--json')) console.log(JSON.stringify(rows, null, 2));
  else for (const a of rows) console.log(`- ${a.name} (${a.domain}) | Form14a:${a.citesForm14a} | 3Day:${a.discloses3DayRule} | Carpet:${a.carpetMode}`);
} else if (args.includes('--cleaners')) {
  const rows = args.includes('--abn-only') ? filterOperators({ publishesAbn: true }) : BENCHMARKS.transparencyStudy.operators;
  if (args.includes('--json')) console.log(JSON.stringify(rows, null, 2));
  else for (const o of rows) console.log(`- ${o.name} (${o.domain}) | FullPrice:${o.publishesFullBondPricing} | GST:${o.disclosesGst} | ABN:${o.publishesAbn}`);
} else if (args.includes('--suburbs')) {
  const rows = getSuburbsByRegion(getArg('--region'));
  if (args.includes('--json')) console.log(JSON.stringify(rows, null, 2));
  else for (const s of rows) console.log(`- ${s.name} (${s.postcode}, ${s.region}) | ${s.rateRange} | ${s.url}`);
} else {
  const summary = getHeadlineSummary();
  if (args.includes('--json')) console.log(JSON.stringify(summary, null, 2));
  else {
    console.log(`Brisbane Tenancy Benchmarks (Release v${summary.releaseVersion}, ${summary.revalidatedAt})`);
    console.log(`- 42 QLD Agencies: ${summary.pmHighlights.omitForm14aPct}% omit Form 14a | ${summary.pmHighlights.omit3DayRulePct}% omit 3-day s.66(4) rule | ${summary.pmHighlights.carpetBlanketAllLeasesPct}% blanket carpet demand | ${summary.pmHighlights.petFleaCertPct}% pet flea cert`);
    console.log(`- 72 Brisbane Cleaners: ${summary.transparencyHighlights.omitUpfrontFullPricePct}% omit full upfront AUD price | ${summary.transparencyHighlights.omitGstClarityPct}% omit GST clarity | ${summary.transparencyHighlights.guaranteeWithoutWindowPct}% guarantee claimers omit numeric window | ${summary.transparencyHighlights.publishesAbnPct}% publish ABN`);
    console.log(`- 29 Greater Brisbane Suburbs indexed across 6 corridors (1-bed $310-$380, 2-bed $390-$555, 3-bed 2-bath $610-$765, 4-bed 2-bath $730-$915 inc. GST)`);
  }
}
