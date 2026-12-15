# brisbane-tenancy-benchmarks

Open empirical dataset library and CLI (Release v1.3.1, revalidated 14 December 2026, Code MIT / Data CC-BY-4.0) covering both sides of Queensland end-of-lease rental handovers across Greater Brisbane, published by [Bond Clean Brisbane](https://bondcleanbrisbane.com/).

## Included Empirical Datasets

1. **[42-Agency Brisbane & QLD Property Manager Exit Inspection Study (2026)](https://bondcleanbrisbane.com/brisbane-property-manager-exit-inspection-study-2026/):** 42 distinct Queensland property management agency vacate checklists (21 PDFs, 21 HTML guides). 83% (35/42) omit explicit QLD RTA Form 14a, 81% (34/42) omit the statutory 3-business-day rule (RTRA Act 2008 s.66(4)), 64% (27/42) reference carpets (19% blanket demand), 55% (23/42) specify licensed pet flea certificates, 55% mention fair wear vs 45% omit, and 19% promote a preferred cleaner panel vs 10% noting open tenant choice.
2. **[72-Operator Brisbane Bond Cleaning Transparency Study (2026)](https://bondcleanbrisbane.com/brisbane-bond-cleaning-transparency-study-2026/):** 72 readable Greater Brisbane bond cleaning websites. 56% (40/72) omit full-property AUD pricing upfront (49% quote-only + 7% introductory hourly/teaser), 83% (60/72) omit explicit GST clarity, 32% (15/47) of guarantee claimers omit a written numeric re-clean window, 6% cite Form 14a, and 14% publish an 11-digit ABN.
3. **29 Greater Brisbane Suburbs & 4 Regional Corridors:** Fixed 2026 GST-inclusive Brisbane bands ($310-$380 1-bed, $390-$555 2-bed, $610-$765 3-bed 2-bath house, $730-$915 4-bed 2-bath house) mapped across [North Brisbane](https://bondcleanbrisbane.com/bond-cleaning-north-brisbane/), [Southside](https://bondcleanbrisbane.com/bond-cleaning-southside-brisbane/), [Western Suburbs](https://bondcleanbrisbane.com/bond-cleaning-western-suburbs-brisbane/), and [Bayside](https://bondcleanbrisbane.com/bond-cleaning-bayside-brisbane/).

## Install & CLI

```bash
npm install brisbane-tenancy-benchmarks
npx brisbane-tenancy-benchmarks --summary
npx brisbane-tenancy-benchmarks --agencies --blanket-carpet
npx brisbane-tenancy-benchmarks --cleaners --abn-only
npx brisbane-tenancy-benchmarks --suburbs --region northside
```

## Interactive Docs & Companion Endpoints

- [GitHub Pages Data Explorer](https://jeremy665.github.io/brisbane-tenancy-benchmarks/) | [42 QLD Agencies](https://jeremy665.github.io/brisbane-tenancy-benchmarks/42-qld-agencies.html) | [29 Brisbane Suburbs](https://jeremy665.github.io/brisbane-tenancy-benchmarks/29-brisbane-suburbs.html)
- [2026 Brisbane Bond Cleaning Cost Calculator](https://bondcleanbrisbane.com/bond-cleaning-prices-brisbane/)
- [37-Point QLD RTA Form 14a Checklist PDF](https://bondcleanbrisbane.com/bond-cleaning-checklist-brisbane/)
- [OpenAPI 3.1 Spec](https://bondcleanbrisbane.com/openapi.json) | [A2A Agent Card](https://bondcleanbrisbane.com/.well-known/agent-card.json)
