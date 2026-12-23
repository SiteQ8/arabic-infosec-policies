# <img src="about/mark.svg" width="36" height="36" alt="" align="center"> سياسات أمن المعلومات بالعربية

<!-- film -->
![Ten seconds of the reading page: a search for the time to start, then the first row of the bank’s table beside the first row of the hospital’s](about/flow.gif)

Four information security policies in Arabic, ready to adapt.

**[Open it](https://siteq8.github.io/arabic-infosec-policies/)** | [How it works](https://siteq8.github.io/arabic-infosec-policies/about/en/) | [بالعربية](#بالعربية)
<!-- /film -->

The policies are written in Arabic: a general information security policy, access control, AI governance and zero trust, each of them a thousand words or more. With them are templates, guides, and an example of how a bank, a hospital and a government body each adapt the same text. A command line tool writes the four in the name of your organization.

<div dir="rtl">

## بالعربية

<!-- film-ar -->
أربع سياسات لأمن المعلومات بالعربية جاهزة للتعديل.

**[افتحها](https://siteq8.github.io/arabic-infosec-policies/)** | [شرحها](https://siteq8.github.io/arabic-infosec-policies/about/)
<!-- /film-ar -->

مع السياسات قوالبها وأدلة تطبيقها، وثلاثة أمثلة تبين كيف يعدل البنك والمستشفى والوزارة النص نفسه ليناسب عملهم.

## الوثائق

| السياسة | أقسامها | ما فيها |
|---|---|---|
| [السياسة الشاملة لأمن المعلومات](policies/comprehensive_infosec_policy.md) | 15 | الأدوار، والتصنيف، والوصول، والتشفير، والسحابة، والحوادث، والمخاطر، والموردون، والاستمرارية |
| [سياسة التحكم في الوصول](policies/access_control_policy.md) | 12 | الحسابات، والمصادقة، والصلاحيات، والوصول عن بعد وفي الطوارئ، والمراجعة |
| [سياسة حوكمة الذكاء الاصطناعي](policies/ai_governance_policy.md) | 13 | المبادئ، ودورة حياة النموذج وأمنه، والمخاطر، واللجنة والأدوار، والحوادث |
| [سياسة انعدام الثقة](policies/zero_trust_policy.md) | 12 | الهوية، والأجهزة، والشبكة، والبيانات والتطبيقات، والمراقبة، ومراحل التنفيذ |

| للتطبيق | الوثائق |
|---|---|
| الأدلة | [تطبيق السياسات](docs/implementation_guide.md)، و[تخصيصها](docs/customization_guide.md)، و[خريطة الامتثال](docs/compliance_mapping.md) |
| القوالب | [قالب سياسة](templates/policy_template.md)، و[قائمة تحقق فيها 81 بندا](templates/compliance_checklist.md)، و[سجل مخاطر بصيغة Excel](templates/risk_assessment_template.xlsx) |
| الأمثلة | [القطاع المصرفي](examples/banking_example.md)، و[القطاع الصحي](examples/healthcare_example.md)، و[القطاع الحكومي](examples/government_example.md)، والمؤسسات فيها متخيلة |

## ما تغطيه من المعايير

هذا عدد الضوابط التي لها قسم في السياسات الأربع، ووجود القسم لا يعني الالتزام، لأن الالتزام يثبت بالتطبيق والدليل.

| المعيار | له قسم | المجموع |
|---|---|---|
| ISO/IEC 27001:2022، ضوابط الملحق A | 58 | 93 |
| NIST CSF 2.0، الفئات | 22 | 22 |
| CIS Controls 8.1 | 16 | 18 |
| CORF 1.0، أقسام الجزء السيبراني | 21 | 33 |
| PCI DSS 4.0.1، المتطلبات الرئيسية | 11 | 12 |
| CISA Zero Trust Maturity Model 2.0 | 8 | 8 |
| NIST AI RMF 1.0، الوظائف | 4 | 4 |

وأكثر ما ينقصها ضوابط الأمن المادي وإدارة التغيير وأمن البريد الإلكتروني، والتفصيل في [خريطة الامتثال](docs/compliance_mapping.md).

## الاستخدام

تعمل أداة سطر الأوامر بلا تثبيت إذا كان على جهازك Node.js من الإصدار 16 فأحدث:

</div>

```bash
# the documents and their ids
npx github:SiteQ8/arabic-infosec-policies list

# the four policies with the name of your organization, in ./customized-policies
npx github:SiteQ8/arabic-infosec-policies customize --org "شركة المثال"

# where each control of a standard is addressed, and what is missing
npx github:SiteQ8/arabic-infosec-policies audit --standard iso27001

# one document, copied to the current folder
npx github:SiteQ8/arabic-infosec-policies export --policy zero_trust
```

<div dir="rtl">

وتستخدم الدوال نفسها في برنامجك:

</div>

```javascript
const { listPolicies, customizePolicy, getComplianceCoverage } = require('arabic-infosec-policies');

listPolicies().map((p) => p.name);
customizePolicy('comprehensive', { orgName: 'شركة المثال' });
getComplianceCoverage();   // [{ standard, covered, total, coverage }, ...]
```

<div dir="rtl">

ولتشغيل الصفحة على جهازك أو اختبار المستودع:

</div>

```bash
git clone https://github.com/SiteQ8/arabic-infosec-policies.git
cd arabic-infosec-policies
python3 -m http.server 8000    # the page
npm test                       # the texts, the map and the functions
```

<div dir="rtl">

## حدودها

السياسات نماذج لا تعتمد كما هي، فعدلها على عمل مؤسستك ومخاطرها، وراجع المدد والأرقام فيها، واعرضها على المختص القانوني، وهي عمل مستقل لا يمثل أي جهة تنظيمية.

والتصحيحات مرحب بها، وفي [CONTRIBUTING.md](CONTRIBUTING.md) ما ينبغي مراعاته في النصوص، وفي [SECURITY.md](SECURITY.md) طريقة الإبلاغ عن مشكلة أمنية.

</div>

<!-- about -->
## In my textbook

<a href="https://cyberingulf.3li.info/"><img src="about/books-en.webp" width="280" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

The general policy and the access control policy are used in the chapter on laws and standards of my textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/), the zero trust policy in the chapter of that name, and the AI policy in the one on emerging technologies. The book’s tables of standards are corrected from the coverage map in this repository.

Arabic InfoSec Policies is the work of [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait. [My other tools](https://github.3li.info/)

<br clear="both">

<div dir="rtl">

## في كتابي

<a href="https://gulfcyber.3li.info/"><img src="about/books-ar.webp" width="280" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

في فصل الحوكمة من كتابي [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/) نصوص من السياسة الشاملة وسياسة التحكم في الوصول، وسياسة انعدام الثقة في فصل المعمارية الأمنية، وسياسة حوكمة الذكاء الاصطناعي في فصله، ومن خريطة الامتثال هنا تصحح جداول الكتاب التي تربط الفصول بالمعايير.

سياسات أمن المعلومات بالعربية من عمل [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات في الكويت، و[هذه بقية أدواتي](https://github.3li.info/ar/).

<br clear="both">

</div>
<!-- /about -->

## الرخصة

<div dir="rtl">

برخصة MIT، ونصها في الملف [LICENSE](LICENSE).

</div>
