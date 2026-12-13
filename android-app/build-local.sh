#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

if [ -d "$PWD/.tools/jdk" ]; then
  export JAVA_HOME="$PWD/.tools/jdk"
  export PATH="$JAVA_HOME/bin:$PATH"
fi

if [ -d "$HOME/Android/Sdk" ] && [ -z "${ANDROID_HOME:-}" ]; then
  export ANDROID_HOME="$HOME/Android/Sdk"
fi

export GRADLE_USER_HOME="${GRADLE_USER_HOME:-$PWD/.gradle-home}"

chmod +x ./generate-private-keystore.sh
if [ ! -f keystore.properties ] || [ ! -f release-keystore.jks ]; then
  ./generate-private-keystore.sh
fi

TASKS="assembleFullRelease bundleFullRelease assembleFreemiumRelease bundleFreemiumRelease assembleDemoRelease"

if [ -x "$PWD/.tools/gradle-8.10.2/bin/gradle" ]; then
  "$PWD/.tools/gradle-8.10.2/bin/gradle" --no-daemon $TASKS
elif [ -x ./gradlew ]; then
  ./gradlew --no-daemon $TASKS
elif command -v gradle >/dev/null 2>&1; then
  gradle --no-daemon $TASKS
else
  echo "Please install Gradle 8.10+ / Android Studio, or trigger '.github/workflows/build-android.yml' on GitHub Actions!"
  exit 1
fi

OUT_DIR="../android-release/builds"
mkdir -p "$OUT_DIR"
cp app/build/outputs/apk/full/release/*.apk "$OUT_DIR/OBJECT-404-Winter-of-Warm-Hearts-v1.0.0-full.apk"
cp app/build/outputs/bundle/fullRelease/*.aab "$OUT_DIR/OBJECT-404-Winter-of-Warm-Hearts-v1.0.0-playstore-paid.aab"
cp app/build/outputs/bundle/fullRelease/*.aab "$OUT_DIR/OBJECT-404-Winter-of-Warm-Hearts-v1.0.0-playstore.aab"
cp app/build/outputs/bundle/freemiumRelease/*.aab "$OUT_DIR/OBJECT-404-Winter-of-Warm-Hearts-v1.0.0-playstore-freemium.aab"
cp app/build/outputs/apk/freemium/release/*.apk "$OUT_DIR/OBJECT-404-Winter-of-Warm-Hearts-v1.0.0-freemium.apk"
cp app/build/outputs/apk/demo/release/*.apk "$OUT_DIR/OBJECT-404-Winter-of-Warm-Hearts-v1.0.0-demo.apk"

echo ""
echo "✓ Standalone Full APK:          $OUT_DIR/OBJECT-404-Winter-of-Warm-Hearts-v1.0.0-full.apk"
echo "✓ Google Play Paid AAB:         $OUT_DIR/OBJECT-404-Winter-of-Warm-Hearts-v1.0.0-playstore-paid.aab"
echo "✓ Google Play Freemium IAP AAB: $OUT_DIR/OBJECT-404-Winter-of-Warm-Hearts-v1.0.0-playstore-freemium.aab"
echo "✓ Freemium IAP Test APK:        $OUT_DIR/OBJECT-404-Winter-of-Warm-Hearts-v1.0.0-freemium.apk"
echo "✓ Standalone Free Demo APK:     $OUT_DIR/OBJECT-404-Winter-of-Warm-Hearts-v1.0.0-demo.apk"
