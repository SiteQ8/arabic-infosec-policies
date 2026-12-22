const fs = require('fs');
const path = require('path');
const { getPolicy, listPolicies, customizePolicy, getStandards, getComplianceCoverage, templates, examples } = require('./index');

let failed = 0;
function test(name, fn) {
  try { fn(); console.log(`ok   ${name}`); } catch (e) { failed++; console.log(`FAIL ${name}: ${e.message}`); }
}
function assert(ok, message) { if (!ok) throw new Error(message || 'assertion failed'); }
const root = path.join(__dirname, '..');

test('there are four policies and each file exists', () => {
  assert(listPolicies().length === 4);
  [...listPolicies(), ...templates, ...examples].forEach((p) => assert(fs.existsSync(path.join(root, p.file)), p.file));
});
test('a policy comes with its text', () => {
  const p = getPolicy('comprehensive');
  assert(p.meta.id === 'comprehensive' && /[\u0600-\u06FF]/.test(p.content));
});
test('an unknown policy is null', () => assert(getPolicy('nonexistent') === null));
test('the name of the organization goes into every policy', () => {
  listPolicies().forEach((p) => {
    const t = customizePolicy(p.id, { orgName: 'شركة الاختبار' });
    assert(!t.includes('[اسم المؤسسة]') && t.includes('شركة الاختبار'), p.id);
  });
});
test('every section named in the coverage map is in its policy', () => {
  getStandards().forEach((s) => s.items.forEach((i) => (i.in || []).forEach((x) => {
    const [id, n] = x.split(' ');
    assert(new RegExp(`^#{2,3} ${n.replace('.', '\\.')}\\.? `, 'm').test(getPolicy(id).content), `${s.id} ${i.id}: ${x}`);
  })));
});
test('the coverage counts come from the map', () => {
  const c = getComplianceCoverage();
  assert(c.length === 7);
  c.forEach((x) => assert(x.covered > 0 && x.covered <= x.total && x.coverage === Math.round(x.covered / x.total * 100), x.standard));
  assert(c.find((x) => x.id === 'iso27001').total === 93);
});
test('the mapping document states the same counts', () => {
  const doc = fs.readFileSync(path.join(root, 'docs/compliance_mapping.md'), 'utf-8');
  getComplianceCoverage().forEach((x) => assert(doc.includes(`| ${x.covered} | ${x.total} |`), x.standard));
});
test('the Arabic texts carry no diacritics', () => {
  ['policies', 'docs', 'examples', 'templates'].forEach((d) => fs.readdirSync(path.join(root, d)).filter((f) => f.endsWith('.md')).forEach((f) => {
    assert(!/[\u064B-\u0652]/.test(fs.readFileSync(path.join(root, d, f), 'utf-8')), `${d}/${f}`);
  }));
});

console.log(failed ? `\n${failed} failed` : '\nall passed');
process.exit(failed ? 1 : 0);
