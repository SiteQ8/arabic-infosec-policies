#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const lib = require('./index');

const BASE = path.join(__dirname, '..');
const POLICIES = lib.listPolicies();
const ALL = [...POLICIES, ...lib.templates, ...lib.examples];

const color = process.stdout.isTTY && !process.env.NO_COLOR;
const paint = (code) => (s) => (color ? `\x1b[${code}m${s}\x1b[0m` : String(s));
const bold = paint(1), dim = paint(2), green = paint(32), red = paint(31);

const args = process.argv.slice(2);
function option(name) {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : null;
}
function fail(message) {
  console.error(red(message));
  process.exitCode = 1;
}

function help() {
  console.log(`${bold('سياسات أمن المعلومات بالعربية')}  ${dim('arabic-infosec')}

  list                        السياسات والقوالب والأمثلة
  show <id>                   نص وثيقة منها
  audit                       ما في السياسات من ضوابط كل معيار
  audit --standard <name>     ضوابط معيار واحد وما ينقص منها
  export --policy <id>        نسخة من الوثيقة في المجلد الحالي
  customize --org <name>      السياسات الأربع باسم مؤسستك
  stats                       عدد الوثائق وحجمها

مثال: arabic-infosec audit --standard iso27001`);
}

function list() {
  const print = (title, items) => {
    console.log(`\n${bold(title)}`);
    items.forEach((x) => console.log(`  ${x.id.padEnd(22)}${x.name}${x.standards ? dim('  ' + x.standards.join('، ')) : ''}`));
  };
  print('السياسات', POLICIES);
  print('القوالب', lib.templates);
  print('الأمثلة', lib.examples);
}

function audit(wanted) {
  const plain = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  const all = lib.getStandards();
  const exact = wanted ? all.filter((s) => plain(s.id) === plain(wanted)) : all;
  const standards = exact.length ? exact : all.filter((s) => plain(s.id + s.name).includes(plain(wanted)));
  if (!standards.length) return fail(`لا يوجد معيار بهذا الاسم: ${wanted}`);
  for (const s of standards) {
    const there = s.items.filter((i) => i.in);
    const width = 30, full = Math.round(there.length / s.items.length * width);
    console.log(`\n${bold(s.name)}  ${dim(s.unit)}`);
    console.log(`  ${green('#'.repeat(full))}${dim('.'.repeat(width - full))}  ${there.length} من ${s.items.length}`);
    if (!wanted) continue;
    there.forEach((i) => console.log(`  ${i.id.padEnd(13)} ${i.title}  ${dim(i.in.join(', '))}`));
    const missing = s.items.filter((i) => !i.in);
    if (missing.length) {
      console.log(`\n  ${bold('ما لا تغطيه السياسات')}`);
      missing.forEach((i) => console.log(`  ${i.id.padEnd(13)} ${i.title}`));
    }
  }
  console.log(`\n${dim('وجود قسم للضابط لا يعني الالتزام به، والالتزام يثبت بالتطبيق والدليل.')}`);
}

function find(id) {
  const item = ALL.find((x) => x.id === id);
  if (!item) fail(`لا توجد وثيقة بهذا المعرف: ${id || ''}\nاستخدم الأمر list لعرض المعرفات`);
  return item;
}

function show(id) {
  const item = find(id);
  if (!item) return;
  if (item.file.endsWith('.xlsx')) return console.log(`هذا القالب ملف Excel: ${path.join(BASE, item.file)}`);
  console.log(fs.readFileSync(path.join(BASE, item.file), 'utf-8'));
}

function exportFile(id) {
  const item = find(id);
  if (!item) return;
  const dest = path.join(process.cwd(), `${item.id}_export${path.extname(item.file)}`);
  fs.copyFileSync(path.join(BASE, item.file), dest);
  console.log(`نسخت الوثيقة إلى ${dest}`);
}

function customize(orgName) {
  if (!orgName) return fail('اكتب اسم المؤسسة: customize --org "اسم المؤسسة"');
  const dir = path.join(process.cwd(), 'customized-policies');
  fs.mkdirSync(dir, { recursive: true });
  POLICIES.forEach((p) => {
    const dest = path.join(dir, path.basename(p.file));
    fs.writeFileSync(dest, lib.customizePolicy(p.id, { orgName }), 'utf-8');
    console.log(`  ${p.name}  ${dim(dest)}`);
  });
  console.log(`\nكتبت السياسات الأربع باسم ${orgName}، فراجعها قبل اعتمادها.`);
}

function stats() {
  const texts = ALL.filter((x) => x.file.endsWith('.md')).map((x) => fs.readFileSync(path.join(BASE, x.file), 'utf-8'));
  const words = texts.reduce((n, t) => n + t.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length, 0);
  console.log(`السياسات ${POLICIES.length}، والقوالب ${lib.templates.length}، والأمثلة ${lib.examples.length}، والمعايير في الخريطة ${lib.getStandards().length}`);
  console.log(`الكلمات في الوثائق النصية: ${words}`);
}

switch (args[0]) {
  case 'list': list(); break;
  case 'show': show(args[1]); break;
  case 'audit': audit(option('standard')); break;
  case 'export': exportFile(option('policy')); break;
  case 'customize': customize(option('org')); break;
  case 'stats': stats(); break;
  default: help();
}
