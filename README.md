<!-- logo -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="about/logo-dark.svg">
    <img src="about/logo.svg" height="84" alt="Arabic InfoSec Policies">
  </picture>
</p>
<!-- /logo -->

# سياسات أمن المعلومات بالعربية

<div dir="rtl">

أربع سياسات كاملة لأمن المعلومات كتبت بالعربية، مع قوالبها وأدلة تطبيقها وأمثلة لتخصيصها في ثلاثة قطاعات، لمن يكتب سياسات مؤسسته أو يراجعها أو يدرسها.

**[اقرأ السياسات في الموقع](https://siteq8.github.io/arabic-infosec-policies/)**

<img src="about/shot-ar.webp" width="100%" alt="صفحة القراءة، وفيها قائمة الوثائق والسياسة الشاملة">

## الوثائق

| السياسة | أقسامها | ما فيها |
|---|---|---|
| [السياسة الشاملة لأمن المعلومات](policies/comprehensive_infosec_policy.md) | 15 | الأدوار، والتصنيف، والوصول، والتشفير، والسحابة، والحوادث، والمخاطر، والموردون، والاستمرارية |
| [سياسة التحكم في الوصول](policies/access_control_policy.md) | 12 | الحسابات، والمصادقة، والصلاحيات، والوصول عن بعد وفي الطوارئ، والمراجعة |
| [سياسة حوكمة الذكاء الاصطناعي](policies/ai_governance_policy.md) | 13 | المبادئ، ودورة حياة النموذج وأمنه، والمخاطر، واللجنة والأدوار، والحوادث |
| [سياسة انعدام الثقة](policies/zero_trust_policy.md) | 12 | الهوية، والأجهزة، والشبكة، والبيانات والتطبيقات، والمراقبة، ومراحل التنفيذ |

| للتطبيق | |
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
## The author and the book

<a href="https://cyberingulf.3li.info/"><img src="about/books-en.webp" width="360" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

Arabic InfoSec Policies is by [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait who leads security architecture at one of the largest financial institutions in the country and chairs cybersecurity risk committees in the financial sector in Kuwait and the Arabian Gulf.

Its information is used to update his textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/). The controls in the compliance map are counted again with every change to a policy and every new edition of a standard, and the book’s tables of frameworks are corrected from that count. It adds:

- The full Arabic text of a general security policy and an access control policy (chapter 4, Laws, Regulations, and Standards)
- What the four policies cover in ISO 27001, and what they leave out (chapter 4, Laws, Regulations, and Standards)
- A zero trust policy applied in three phases (chapter 12, Zero Trust Architecture)
- An AI governance policy that runs from planning to operation (chapter 22, Emerging Technologies)

The [About page](https://siteq8.github.io/arabic-infosec-policies/about/en/) shows where each of these lands in the book.

<br clear="both">

<div dir="rtl">

## عن الأداة والكتاب

<a href="https://gulfcyber.3li.info/"><img src="about/books-ar.webp" width="360" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

أربع سياسات كاملة لأمن المعلومات بالعربية مع قوالبها وأدلتها، وأمثلة لتخصيصها في المصرف والمستشفى والجهة الحكومية.

الأداة من إعداد [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات يقود هندسة الأمن في إحدى كبرى المؤسسات المالية في الكويت، ويرأس لجانا لمخاطر الأمن السيبراني في القطاع المالي في الكويت والخليج العربي.

تستخدم معلومات الأداة في تحديث كتابه [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/).

يعاد عد الضوابط في خريطة الامتثال مع كل تعديل في السياسات وكل نسخة جديدة من معيار، ومن هذا العد تصحح جداول الكتاب التي تربط الفصول بالأطر.

- النص العربي الكامل للسياسة الشاملة وسياسة التحكم في الوصول (الفصل 4، الحوكمة والسياسات والأطر والامتثال)
- ما تغطيه السياسات الأربع من ضوابط ISO 27001 وما ينقصها (الفصل 4، الحوكمة والسياسات والأطر والامتثال)
- سياسة لانعدام الثقة تطبق على ثلاث مراحل (الفصل 13، المعمارية الأمنية)
- سياسة لحوكمة الذكاء الاصطناعي من التخطيط إلى التشغيل (الفصل 18، الذكاء الاصطناعي وأمن المعلومات)

في [صفحة عن الأداة](https://siteq8.github.io/arabic-infosec-policies/about/) موضع كل إضافة من فصول الكتاب.

<br clear="both">

</div>
<!-- /about -->

## الرخصة

<div dir="rtl">

برخصة MIT، ونصها في الملف [LICENSE](LICENSE).

</div>
