غرفة الأسرار – Escape 3D | Android project
============================================

المشروع يحتوي على:
- لعبة ألغاز عربية بخمسة مستويات.
- واجهة WebView محلية مناسبة للهاتف.
- ملفات Android Studio.
- سير عمل GitHub Actions لبناء APK تلقائياً.

بناء APK باستخدام Android Studio:
1) فك ضغط الملف وافتح مجلد GhurfatAlAsrar في Android Studio.
2) استخدم JDK 17 واترك Gradle Sync يكتمل.
3) اختر Build > Build Bundle(s) / APK(s) > Build APK(s).
4) الناتج: app/build/outputs/apk/debug/app-debug.apk

بناء APK عبر GitHub Actions:
1) أنشئ مستودع GitHub جديداً وارفع محتويات هذا المجلد إليه.
2) افتح تبويب Actions وشغّل "Build Android APK" (أو ادفع التغييرات إلى main).
3) بعد نجاح التشغيل افتح صفحة التشغيل (workflow run).
4) حمّل artifact باسم ghurfat-alasrar-debug-apk؛ يحتوي على app-debug.apk.

ملاحظات مهمة:
- لم يُبنَ APK داخل هذه البيئة لعدم توفر Android SDK.
- APK الناتج من assembleDebug نسخة اختبارية غير موقعة للنشر على Google Play.
- النشر على Google Play يتطلب إعداد توقيع إصدار release، واختبارات، واستيفاء متطلبات المتجر.
- الرسوم الحالية واجهة لعبة ويب بخزنة مرسومة عبر CSS، وليست مشهداً بمحرك 3D حقيقي.
