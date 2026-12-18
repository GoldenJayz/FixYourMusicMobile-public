# Fix My Music

Fixed Spotify Streaming at Roger Williams University on a 4000+ device network in 2024, through VPN split tunneling.
Built utilizing no AI-tools besides to strip out sensitive information in the old private repository. Backend is
not included, and this code will not work without it. 

## How it works

1. Each user is provided with an access key.
2. Sends a key to the backend and the backend send a Wireguard config.
3. Then the native code creates a tunnel only for Spotify so it saves server load.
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


### Original Notes from original REPO
I have a random Private and Public Key so VPN will not work but when added it will work.

Passing authKey to backend to retrieve configuration and load in Native Code

Clone this on MacOS Desktop and delete podlock file bundle exec in root pod install in ios

on macos when developing turn off the Firewall

add #include <sys/types.h>

in wireguardkitgo under sources comment out [ -n "$(REAL_GOROOT)"]

install old Go version package 1.19 off the official website and change the path in build script.

Have build script as

` #!/bin/sh

build_wireguard_go_bridge.sh - Builds WireGuardKitGo
Figures out the directory where the wireguard-apple SPM package
is checked out by Xcode (so that it works when building as well as
archiving), then cd-s to the WireGuardKitGo directory
and runs make there.
export GOROOT="/usr/local/go" export PATH=${PATH}:/usr/local/go/bin/go

echo "Using GOROOT=$GOROOT"

project_data_dir="$BUILD_DIR"

The wireguard-apple README suggests using ${BUILD_DIR%Build/*}, which
doesn't seem to work. So here, we do the equivalent in script.
while true; do parent_dir=$(dirname "$project_data_dir") basename=$(basename "$project_data_dir") project_data_dir="$parent_dir" if [ "$basename" = "Build" ]; then break fi done

The wireguard-apple README looks into
SourcePackages/checkouts/wireguard-apple, but Xcode seems to place the
sources in SourcePackages/checkouts/ so just playing it safe and
trying both.
checkouts_dir="$project_data_dir"/SourcePackages/checkouts if [ -e "$checkouts_dir"/wireguard-apple ]; then checkouts_dir="$checkouts_dir"/wireguard-apple fi

wireguard_go_dir="$checkouts_dir"/Sources/WireGuardKitGo

To ensure we have Go in our path, we add where
Homebrew generally installs executables
export PATH=${PATH}:/usr/local/go/bin/go
cd "$wireguard_go_dir" && /usr/bin/make `

Try converting folders into groups and then redoing the whole process off the guide aand the wireguard guide.

If doesnt work create a new non react native project and try nd see if that works

Download wireguard-apple version 1.0.15-26 Change WireGuardKitC.h to #include <sys/types.h> copy it in ~/Library/Developer/Xcode/DerviedData/SourcePackages/checkouts

Steps to recreate what I did

Have the same build script "build_wireguard_go_bridge.sh" as me
Install go 1.19 and have the path changed in the build script (you can do this by doing "which go")
Make sure you have go 1.19 by doing "go version"
Download "https://github.com/WireGuard/wireguard-apple/releases/tag/1.0.15-26"
Edit Sources/WireGuardKitC/WireGuardKitC.h
At the top add "#include <sys/types.h>"
Include this local version in Xcode
Build your project (it will fail the first time)
Copy wireguard-apple you downloaded earlier to ~/Library/Developer/Xcode/DerviedData/SourcePackages/checkouts
Everything in Xcode needs to be converted to group
yarn add ../Tunnel cd ios pod install

Pretty sure the codegen i had before fucked up the import/compilation also check if the .swift file is in the devpod

I think loading preferneces isnt working because the turbo module is separate from the actual app itself

Create turbo module from within the node_modules folder and pod install it into the thing

you wanna use react native community cli to generate a turbo module and build it from there and move it to the node_modules folder in your app

Make sure network entitlements are in the apps target and not just the network extension.

in metro.config.js uncomment line 16 when compiling for android

To do:

Create Docs for how to do this.

Program backend to generate and add keys for people (pre-generate peers?)

If I pregenerate peers and add them to the file and in the database have peers

Pregen peers like 10 at once then add them to the server

Create a server script that generates 10 peer configurations then adds them to the wireguard configuration

Save a public/private key on each device and that will be the configuration

Send API request with the key and save the key on the users phone

Have a file with unused keys and have the server catch

The db with the unused keys cannot be on the database it would have to be a json file that cannot be accessible via internet

Bug where the first time you connect it does not connect the vpn Make it so it warns you if you havent added your admin key yet

Future add dashboard for FixMyMusic admin

ADD when deploying to Apple for WireGuard implementation

"dependencies": {
    "@react-native-async-storage/async-storage": "^2.1.2",
    "react": "19.0.0",
    "react-native": "0.78.0",
    "tunnel": "../Tunnel"
  },
