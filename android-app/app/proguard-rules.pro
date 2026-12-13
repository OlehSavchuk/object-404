# Keep @JavascriptInterface methods on AndroidJsBridge so R8 never strips or renames them in release builds
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}
-keep class com.olehsavchuk.object404.winter.MainActivity$AndroidJsBridge { *; }
-keepattributes JavascriptInterface

# Google Play Billing & Play Games Services safety rules
-keep class com.android.vending.billing.** { *; }
-dontwarn com.google.android.gms.**
