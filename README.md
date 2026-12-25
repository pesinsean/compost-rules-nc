# Composting without a permit in North Carolina

[![Test](https://github.com/pesinsean/compost-rules-nc/actions/workflows/test.yml/badge.svg)](https://github.com/pesinsean/compost-rules-nc/actions/workflows/test.yml)

Does a food composting site need a state permit? This tool works it out from the pounds of food a week, the mix, the time on site and the size of the work area.

**Answer:** a site under 1 acre can take up to about 900 pounds of food a week without a state permit, if the compost is finished in three months. At six months, the limit is about 450 pounds.

**[Open the interactive page](https://pesinsean.github.io/compost-rules-nc/)**

[![The compost rules page: sliders for pounds of food a week, wood chips and weeks on site, and the permit a site needs](docs/screenshot.png)](https://pesinsean.github.io/compost-rules-nc/)

## Background

The idea grew out of a group project in a Duke course on sustainable operations (ENV 790) in spring 2026. This tool is separate, solo work, done after the class and published in December 2026. It uses only public rules and data. Nothing from the class project is included, because that was the team's work and used campus data.

## The limits

| | No permit | Small permit | Large permit |
|---|---|---|---|
| Material on site at one time | 100 cubic yards or less, not counting finished compost | 1,000 cubic yards or less | Over 1,000 cubic yards |
| Work area | Under 1 acre | Under 2 acres | 2 acres or more |
| State fees | None | $79.25 to apply, $317 a year | $211.25 to apply, $845 a year |

A site must meet both limits in a column to use it. Sites without a permit still have to follow the state's rules on distance, heat, smells and testing.

## What's here

| File | What it does |
|---|---|
| `compost.js` | The rules and the volume estimate |
| `index.html` | The interactive page. Open it in a browser |
| `tests/compost.test.js` | Checks the limits, fees and distances |

```bash
node tests/compost.test.js
```

The tests need Node.js (CI uses version 22) and no packages.

CI also checks the JavaScript with ESLint. To do the same, run `npm ci` and then `npm run lint`.

## Method

1. Turn pounds of food a week into cubic yards, using EPA's weight for food waste.
2. Add wood chips or leaves in the chosen ratio.
3. Multiply by the weeks each batch stays on site. That gives the most material on site at one time.
4. Compare that volume and the work area with the state's limits.

## Check against published numbers

There's no EIA-style dataset for this, so the check is the law itself. The limits, fees and distances were read from the state rules and statute linked below, and the tests hold the tool to them. The volume estimate hasn't been checked against a real compost site.

## Assumptions

- Food weighs 463 pounds per cubic yard (EPA, 2016). Wet or packed food can weigh much more.
- Three parts wood chips or leaves to one part food, by volume (EPA).
- Nothing shrinks or settles, so the estimate of space needed leans high.

This is a planning aid, not legal advice. Rules checked December 24, 2026.

## Sources

- [15A NCAC 13B .1402](https://www.law.cornell.edu/regulations/north-carolina/15A-N-C-Admin-Code-13B-1402), [.1404](https://www.law.cornell.edu/regulations/north-carolina/15A-N-C-Admin-Code-13B-1404) and [.1406](https://www.law.cornell.edu/regulations/north-carolina/15A-N-C-Admin-Code-13B-1406)
- [G.S. 130A-295.8](https://ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_130A/GS_130A-295.8.html), permit fees
- [EPA volume-to-weight factors](https://www.epa.gov/sites/production/files/2016-04/documents/volume_to_weight_conversion_factors_memorandum_04192016_508fnl.pdf)

Built with Claude.

## License

The code, tests and web page are under the MIT license. See [LICENSE](LICENSE).
