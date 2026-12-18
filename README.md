# Fix My Music

A React Native app for Android and iOS that fixes music streaming on college
campuses, dorms, and other large networks by routing traffic through a
WireGuard tunnel.

## How it works

1. The user enters an access key.
2. The app sends the key to the backend, which returns a WireGuard configuration.
3. The app passes that configuration to native code, which starts the tunnel.
4. On disconnect, the app returns the configuration to the backend.

No keys or server configurations are included in this repository. The backend is
not part of this repository either, so you need your own backend and WireGuard
server to connect.

| Path | Contents |
|---|---|
| `src/` | React Native UI and the WireGuard client class |
| `specs/` | TurboModule spec for the iOS tunnel |
| `android/app/src/main/java/com/fixyourmusic/` | Android tunnel module |
| `ios/network-extension/` | iOS packet tunnel provider |
| `ios/script/` | Build script for the WireGuard Go bridge |

## Requirements

- Node.js 18 or later
- Android: Android Studio with the Android SDK and NDK
- iOS: macOS, Xcode, CocoaPods, and Go 1.19

`package.json` depends on a local `tunnel` package at `../Tunnel`, which holds the
iOS TurboModule. It is not included in this repository.

## Android

In `metro.config.js`, keep the `../Tunnel` watch folder commented out, then run:

```sh
yarn install
yarn android
```

## iOS

1. Install Go 1.19 and check it with `go version`. If it is not in
   `/usr/local/go`, update the path in `ios/script/build_wireguard_go_bridge.sh`.
2. Download [wireguard-apple 1.0.15-26](https://github.com/WireGuard/wireguard-apple/releases/tag/1.0.15-26).
3. Add `#include <sys/types.h>` to the top of
   `Sources/WireGuardKitC/WireGuardKitC.h`.
4. In the `WireGuardKitGo` makefile, comment out the `[ -n "$(REAL_GOROOT)" ]` check.
5. Add your local copy of wireguard-apple to the Xcode project as a Swift package.
   The project looks for it in your Downloads folder by default.
6. In `metro.config.js`, uncomment the `../Tunnel` watch folder.
7. Install the dependencies:

   ```sh
   yarn install
   bundle install
   cd ios
   bundle exec pod install
   ```

8. Build the project in Xcode. The first build is expected to fail.
9. Copy your edited wireguard-apple folder into the project's
   `SourcePackages/checkouts` folder under
   `~/Library/Developer/Xcode/DerivedData`, then build again.

### Troubleshooting

- If `pod install` fails, delete `ios/Podfile.lock` and try again.
- If the device cannot reach the Metro server, check the macOS firewall.
- If Xcode does not pick up files, convert folder references to groups.
- The Network Extension entitlement must be on both the app target and the
  `network-extension` target.
