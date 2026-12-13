#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

if [ ! -f keystore.properties ] && command -v keytool >/dev/null 2>&1; then
  echo "[OBJECT-404] Generating local signing keystore (release-keystore.jks)..."
  keytool -genkeypair -v \
    -keystore release-keystore.jks \
    -storetype PKCS12 \
    -keyalg RSA \
    -keysize 2048 \
    -validity 10000 \
    -alias object404 \
    -storepass object404pass \
    -keypass object404pass \
    -dname "CN=Oleh Savchuk, OU=GameDev, O=Object404, L=Kyiv, C=UA"
  cat > keystore.properties <<EOF
storeFile=release-keystore.jks
storePassword=object404pass
keyAlias=object404
keyPassword=object404pass
EOF
fi

if [ -x ./gradlew ]; then
  ./gradlew assembleFullRelease bundleFullRelease assembleDemoRelease
elif command -v gradle >/dev/null 2>&1; then
  gradle assembleFullRelease bundleFullRelease assembleDemoRelease
else
  echo "Please install Gradle 8.10+ / Android Studio, or trigger '.github/workflows/build-android.yml' on GitHub Actions!"
  exit 1
fi

echo ""
echo "✓ Full APK:        app/build/outputs/apk/full/release/"
echo "✓ Google Play AAB: app/build/outputs/bundle/fullRelease/"
echo "✓ Free Demo APK:   app/build/outputs/apk/demo/release/"
