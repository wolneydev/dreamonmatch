#!/usr/bin/env bash
set -uo pipefail
# Removed -e to allow script to continue even if some commands fail

echo "==> [frontend] Fixing permissions..."
chmod -R 777 /app || true

echo "==> [frontend] Node: $(node -v) | NPM: $(npm -v)"

# Remove node_modules and package-lock.json with proper permissions before installation
echo "==> [frontend] Removing node_modules and package-lock.json..."
cd /app

# Fix permissions on node_modules before removal
if [ -d /app/node_modules ]; then
  echo "==> [frontend] Fixing permissions on node_modules before removal..."
  chmod -R 777 /app/node_modules 2>/dev/null || true
  chown -R root:root /app/node_modules 2>/dev/null || true
  echo "==> [frontend] Removing node_modules..."
  rm -rf /app/node_modules 2>/dev/null || true
  # Wait a bit to ensure filesystem sync
  sleep 1
fi

# Fix permissions on package-lock.json before removal
if [ -f /app/package-lock.json ]; then
  echo "==> [frontend] Fixing permissions on package-lock.json before removal..."
  chmod 777 /app/package-lock.json 2>/dev/null || true
  chown root:root /app/package-lock.json 2>/dev/null || true
  echo "==> [frontend] Removing package-lock.json..."
  rm -f /app/package-lock.json 2>/dev/null || true
fi

# Ensure node_modules directory exists and has correct permissions
mkdir -p /app/node_modules || true
chmod -R 777 /app/node_modules || true

echo "==> [frontend] Cleaning npm cache..."
npm cache clean --force || true

echo "==> [frontend] Installing dependencies via npm..."
echo "==> [frontend] This may take a few minutes on first run..."
set +e
# Use --prefer-offline to avoid network issues
# Use --no-optional to skip optional dependencies that might cause issues
npm install --legacy-peer-deps --no-audit --no-fund --unsafe-perm --prefer-offline
NPM_RC=$?
set -e

# If install failed, try one more time with a clean cache
if [ $NPM_RC -ne 0 ]; then
  echo "==> [frontend] First install attempt failed, retrying with clean cache..."
  npm cache clean --force || true
  sleep 2
  set +e
  npm install --legacy-peer-deps --no-audit --no-fund --unsafe-perm
  NPM_RC=$?
  set -e
fi

if [ $NPM_RC -ne 0 ]; then
  echo ""
  echo "==> [frontend] npm install FAILED (exit $NPM_RC). Printing npm debug logs..."
  echo "------------------------------------------------------------"
  ls -la /root/.npm/_logs || true
  LAST_LOG="$(ls -t /root/.npm/_logs/*debug-0.log 2>/dev/null | head -n 1 || true)"
  if [ -n "$LAST_LOG" ]; then
    echo "==> Showing: $LAST_LOG"
    cat "$LAST_LOG" || true
  else
    echo "==> No debug log found in /root/.npm/_logs"
  fi
  echo "------------------------------------------------------------"
  exit $NPM_RC
fi

echo "==> [frontend] Upgrading Expo SDK to 54..."
echo "==> [frontend] This will ensure all dependencies are compatible with SDK 54..."
set +e
# Fix and update all Expo dependencies to match SDK 54
# This command automatically updates all @expo/* and expo-* packages to compatible versions
echo "==> [frontend] Running: npx expo install --fix"
npx expo install --fix 2>&1 || echo "Warning: expo install --fix had issues, continuing..."
set -e

echo "==> [frontend] Reinstalling dependencies after Expo upgrade..."
set +e
npm install --legacy-peer-deps --no-audit --no-fund --unsafe-perm
NPM_RC=$?
set -e

if [ $NPM_RC -ne 0 ]; then
  echo "==> [frontend] Warning: Reinstall after upgrade had issues, but continuing..."
fi

echo "==> [frontend] Installing @expo/ngrok for tunnel mode..."
npm install -g @expo/ngrok@^4.1.0 || echo "Warning: @expo/ngrok installation failed, continuing anyway..."

echo "==> [frontend] Verifying Expo installation..."
EXPO_VERSION=$(npx expo --version 2>&1 || echo "unknown")
echo "==> [frontend] Expo CLI version: $EXPO_VERSION"

# Check installed Expo SDK version
if [ -f /app/package.json ]; then
  EXPO_SDK=$(grep -o '"expo": "[^"]*"' /app/package.json | grep -o '[0-9]\+\.[0-9]\+\.[0-9]\+' | head -1 || echo "unknown")
  echo "==> [frontend] Expo SDK version in package.json: $EXPO_SDK"
fi

echo ""
echo "=========================================="
echo "==> [frontend] Starting Expo development server..."
echo "==> [frontend] Mode: TUNNEL (QR code will appear below)"
echo "=========================================="
echo ""

# Ensure we're in the right directory
cd /app

# Start Expo with tunnel mode - shows QR code in terminal
# --tunnel: creates tunnel through Expo servers (works in Docker, shows QR code)
# --no-dev: disables dev client mode
# Using exec to replace shell process
exec npx expo start --tunnel 2>&1


