/**
 * arabic-infosec-policies: the four policies, their templates and examples, and where each control is addressed.
 */
const fs = require('fs');
const path = require('path');

const BASE = path.join(__dirname, '..');

const policies = {
  comprehensive: { id: 'comprehensive', name: 'السياسة الشاملة لأمن المعلومات', nameEn: 'Comprehensive Information Security Policy', file: 'policies/comprehensive_infosec_policy.md', standards: ['ISO 27001', 'NIST CSF', 'CIS Controls'] },
  access_control: { id: 'access_control', name: 'سياسة التحكم في الوصول', nameEn: 'Access Control Policy', file: 'policies/access_control_policy.md', standards: ['ISO 27001', 'NIST SP 800-63', 'CIS Controls'] },
  ai_governance: { id: 'ai_governance', name: 'سياسة حوكمة الذكاء الاصطناعي', nameEn: 'AI Governance Policy', file: 'policies/ai_governance_policy.md', standards: ['ISO/IEC 42001', 'NIST AI RMF'] },
  zero_trust: { id: 'zero_trust', name: 'سياسة انعدام الثقة', nameEn: 'Zero Trust Policy', file: 'policies/zero_trust_policy.md', standards: ['NIST SP 800-207', 'CISA ZTMM'] }
};

const templates = [
  { id: 'policy_template', name: 'قالب سياسة أمن المعلومات', file: 'templates/policy_template.md' },
  { id: 'risk_assessment', name: 'قالب تقييم المخاطر', file: 'templates/risk_assessment_template.xlsx' },
  { id: 'compliance_checklist', name: 'قائمة التحقق من الامتثال', file: 'templates/compliance_checklist.md' }
];

const examples = [
  { id: 'banking', name: 'القطاع المصرفي', file: 'examples/banking_example.md' },
  { id: 'healthcare', name: 'القطاع الصحي', file: 'examples/healthcare_example.md' },
  { id: 'government', name: 'القطاع الحكومي', file: 'examples/government_example.md' }
];

const read = (file) => fs.readFileSync(path.join(BASE, file), 'utf-8');

/** A policy and its text, or null when there is none with this id. */
function getPolicy(id) {
  const meta = policies[id];
  if (!meta || !fs.existsSync(path.join(BASE, meta.file))) return null;
  return { meta, content: read(meta.file) };
}

function listPolicies() {
  return Object.values(policies);
}

/** The text of a policy with the name of the organization in it. */
function customizePolicy(id, options = {}) {
  const policy = getPolicy(id);
  if (!policy) return null;
  return options.orgName ? policy.content.replace(/\[اسم المؤسسة\]/g, () => options.orgName) : policy.content;
}

/** The standards, each with its controls and the sections of the policies that address them. */
function getStandards() {
  return JSON.parse(read('data/coverage.json'));
}

/** How many controls of each standard have a section in the policies. A section is not compliance. */
function getComplianceCoverage() {
  return getStandards().map((s) => {
    const covered = s.items.filter((i) => i.in).length;
    return { id: s.id, standard: s.name, covered, total: s.items.length, coverage: Math.round(covered / s.items.length * 100) };
  });
}

module.exports = { getPolicy, listPolicies, customizePolicy, getStandards, getComplianceCoverage, policies, templates, examples };
