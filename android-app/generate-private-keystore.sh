#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

if [ -d "$PWD/.tools/jdk" ]; then
  export JAVA_HOME="$PWD/.tools/jdk"
  export PATH="$JAVA_HOME/bin:$PATH"
fi

FORCE="${1:-}"
if [ -f release-keystore.jks ] && [ -f keystore.properties ] && [ "$FORCE" != "--force" ]; then
  echo "[OBJECT-404] Private release-keystore.jks already exists (pass --force to rotate before first Play Store upload)."
  exit 0
fi

rm -f release-keystore.jks keystore.properties KEYSTORE_BACKUP_PRIVATE.txt

# Generate a cryptographically random 32-character password without printing it to stdout
KS_SECRET="$(python3 -c 'import secrets, string; alphabet = string.ascii_letters + string.digits; print("".join(secrets.choice(alphabet) for _ in range(32)))')"
KEY_ALIAS="object404_upload"

echo "[OBJECT-404] Generating 4096-bit RSA PKCS12 production upload keystore (release-keystore.jks)..."
keytool -genkeypair \
  -keystore release-keystore.jks \
  -storetype PKCS12 \
  -keyalg RSA \
  -keysize 4096 \
  -validity 10000 \
  -alias "$KEY_ALIAS" \
  -storepass "$KS_SECRET" \
  -keypass "$KS_SECRET" \
  -dname "CN=Oleh Savchuk, OU=GameDev, O=Object404 Studio, L=Kyiv, C=UA" >/dev/null 2>&1

umask 077
cat > keystore.properties <<EOF
storeFile=release-keystore.jks
storePassword=$KS_SECRET
keyAlias=$KEY_ALIAS
keyPassword=$KS_SECRET
EOF

FINGERPRINTS="$(keytool -list -v -keystore release-keystore.jks -alias "$KEY_ALIAS" -storepass "$KS_SECRET" | grep -E 'Alias name:|Valid from:|SHA1:|SHA256:')"

cat > KEYSTORE_BACKUP_PRIVATE.txt <<EOF
========================================================================
OBJECT-404: WINTER OF WARM HEARTS — PRIVATE GOOGLE PLAY UPLOAD KEYSTORE
========================================================================
IMPORTANT: Back up BOTH 'release-keystore.jks' AND this file to a secure
password manager or offline encrypted drive BEFORE uploading your first
.aab to Google Play Console! Never commit these files to Git.

Keystore File : android-app/release-keystore.jks
Key Alias     : $KEY_ALIAS
Store Password: $KS_SECRET
Key Password  : $KS_SECRET

Certificate Fingerprints (for Google Play Games Services OAuth client):
$FINGERPRINTS
========================================================================
EOF

chmod 600 release-keystore.jks keystore.properties KEYSTORE_BACKUP_PRIVATE.txt
unset KS_SECRET

echo "✓ Private production keystore written to android-app/release-keystore.jks (chmod 600)"
echo "✓ Private credentials backup saved to android-app/KEYSTORE_BACKUP_PRIVATE.txt (gitignored)"
echo "$FINGERPRINTS"
