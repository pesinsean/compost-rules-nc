// Run: node tests/compost.test.js
const assert = require('assert'),
  C = require('../compost.js');
let n = 0;
const t = (name, f) => {
    f();
    n++;
    console.log('ok', name);
  },
  near = (a, b, tol) => assert.ok(Math.abs(a - b) <= tol, `${a} vs ${b}`);
const site = (o = {}) => C.rules({ lb: 500, browns: 3, weeks: 13, acres: 0.5, food: 'plate', ...o });
t('about 900 pounds a week fits in 100 yards at three months', () => near(C.maxPounds(100, 3, 13), 890, 1));
t('about 450 pounds a week fits at six months', () => near(C.maxPounds(100, 3, 26), 445, 1));
t('yards and pounds undo each other', () => near(C.yards(C.maxPounds(100, 2, 8), 2, 8), 100, 1e-9));
t('a small site under an acre needs no permit', () => assert.equal(site().path, 'exempt'));
t('one acre is too big for the exemption', () => assert.equal(site({ acres: 1 }).path, 'small'));
t('over 100 yards needs a small permit', () => assert.equal(site({ lb: 900 }).path, 'small'));
t('two acres or over 1,000 yards is large', () => {
  assert.equal(site({ acres: 2 }).path, 'large');
  assert.equal(site({ lb: 9000 }).path, 'large');
});
t('fees match the statute', () => {
  const s = site({ lb: 900 }),
    l = site({ acres: 2 });
  assert.deepEqual([s.yearFee, s.applyFee, l.yearFee, l.applyFee], [317, 79.25, 845, 211.25]);
});
t('distance from the property line', () => {
  assert.equal(site().propertyLine, 50);
  assert.equal(site({ lb: 900 }).propertyLine, 100);
  assert.equal(site({ lb: 900, food: 'prep' }).propertyLine, 50);
});
t('distance from homes', () => {
  assert.equal(site().homes, 200);
  assert.equal(site({ lb: 900 }).homes, 200);
  assert.equal(site({ acres: 2 }).homes, 500);
});
console.log(n + ' checks passed');
