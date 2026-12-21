# Escape 3D

لعبة ألغاز عربية مضمّنة كواجهة ويب داخل تطبيق Android.

## البناء

يتطلب Android Studio وJDK 17.

```bash
./gradlew assembleDebug
```

ملف APK الناتج:

`app/build/outputs/apk/debug/app-debug.apk`

لبناء حزمة متجر Google Play:

```bash
./gradlew bundleRelease
```

ملف AAB الناتج:

`app/build/outputs/bundle/release/app-release.aab`