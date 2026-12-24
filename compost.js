// Which North Carolina compost rules apply to a food scrap site, and how much food fits under each limit.
// Rules: 15A NCAC 13B .1402, .1404 and .1406. Fees: G.S. 130A-295.8. A planning aid, not legal advice.
(function (root) {
  const LB_PER_YARD = 463; // food waste, EPA 2016
  const EXEMPT_YARDS = 100,
    SMALL_YARDS = 1000; // most material on site at one time, .1402(g)(2)(B) and (e)(6)(B)
  const FEES = { small: 317, large: 845, apply: 0.25 };
  // Cubic yards on site before the compost is finished. browns = parts of wood chips or leaves for each part of food, by volume.
  // Assumes no shrinking or settling, so it leans high.
  const yards = (lbPerWeek, browns, weeks) => (lbPerWeek / LB_PER_YARD) * (1 + browns) * weeks;
  const maxPounds = (limit, browns, weeks) => (limit * LB_PER_YARD) / ((1 + browns) * weeks);
  // food: 'prep' (scraps from cooking, no meat: Type 2) or 'plate' (leftovers, or anything with meat: Type 3). acres: size of the work area.
  function rules({ lb, browns, weeks, acres, food }) {
    const y = yards(lb, browns, weeks),
      type = food === 'prep' ? 2 : 3;
    const path =
      y <= EXEMPT_YARDS && acres < 1 ? 'exempt' : y <= SMALL_YARDS && acres < 2 ? 'small' : 'large';
    const fee = path === 'exempt' ? 0 : FEES[path];
    return {
      yards: y,
      type,
      path,
      yearFee: fee,
      applyFee: fee * FEES.apply,
      propertyLine: path === 'exempt' || type === 2 ? 50 : 100,
      homes: path === 'large' ? 500 : 200,
      heatDays: type === 2 ? '3 days' : '3 days, or 15 days for turned rows',
      training: type === 3 || path === 'large',
    };
  }
  const api = { LB_PER_YARD, EXEMPT_YARDS, SMALL_YARDS, FEES, yards, maxPounds, rules };
  if (typeof module !== 'undefined') module.exports = api;
  else root.Compost = api;
})(this);
