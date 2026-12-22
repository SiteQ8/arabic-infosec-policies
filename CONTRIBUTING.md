# المساهمة | Contributing

<div dir="rtl">

## النصوص

- اكتب بعربية واضحة كما يكتبها مهندس في الخليج، بلا تشكيل ولا ترجمة حرفية، وضع المصطلح الإنجليزي بين قوسين عند أول ورود.
- حافظ على أرقام الأقسام، لأن خريطة الامتثال تشير إليها.
- إذا غيرت مدة أو رقما في متطلب فاذكر السبب.
- المؤسسات في الأمثلة متخيلة، فلا تذكر اسم شركة أو مصرف حقيقي.

## خريطة الامتثال

البيانات في `data/coverage.json`، ولكل ضابط قائمة بالأقسام التي تتناوله على الصورة `comprehensive 5.3`، فإذا أضفت قسما أو نقلته فعدلها معه، ثم عدل الأعداد في `docs/compliance_mapping.md`.

## قبل أن ترسل التعديل

شغل `npm test`، فهو يتأكد من وجود كل قسم مذكور في الخريطة ومن مطابقة الأعداد ومن خلو النصوص من التشكيل.

</div>

## In English

The texts are Arabic. Keep the section numbers, because the compliance map points to them, and run `npm test` before you open a pull request. Organizations in the examples are fictional and stay that way.
