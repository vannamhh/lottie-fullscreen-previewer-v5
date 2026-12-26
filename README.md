# Lottie Fullscreen Previewer

A fullscreen viewer and inspector for Lottie JSON and `.lottie` files, for designers and developers who need to check an animation before using it. One React codebase runs as a web app and as a Tauri desktop app, with Quick Look support on macOS.

The interface is partly in English and partly in Vietnamese.

## Features

**Open files**

- Drag and drop, file picker or URL. Accepts `.lottie`, Lottie `.json` and zipped dotLottie files.
- Recent files list, stored in the browser or app.
- Three built-in samples that work offline. They were made for this project and are covered by its license.
- Desktop app: opens `.lottie` files from Finder or Explorer. On macOS it is also listed under **Open With** for `.json`.

**Play and view**

- Play, pause, scrub, step by frame, change speed, loop and bounce.
- Zoom, pan and fit modes (contain, cover, fill, original size).
- Checkerboard, solid and gradient backgrounds, grid and center crosshair.
- CSS filters such as brightness, contrast, saturation, hue and blur.
- Fullscreen mode, and a shortcut to hide the controls.

**Inspect and export**

- Inspector with size, frame rate, duration, layers, colors and embedded assets.
- Optimize Lottie JSON: round coordinates, remove names, hidden layers and metadata, minify.
- Convert Lottie JSON to `.lottie`.
- Capture the current frame as PNG.
- Copy embed code for React, web component, React Native or plain HTML.

**Quick Look (macOS)**

- Press Space on a `.lottie` file in Finder to see it play.

## Requirements

Web version:

- Node.js 20.19 or later in the 20.x line, or 22.12 or later

Desktop app, in addition:

- Rust, installed with [rustup](https://rustup.rs)
- macOS 11 or later with the Xcode Command Line Tools (`xcode-select --install`). Full Xcode is not needed.
- Windows: [Visual Studio Build Tools](https://visualstudio.microsoft.com/downloads/) with the **Desktop development with C++** workload, and [WebView2](https://developer.microsoft.com/microsoft-edge/webview2/)

## Installation

There are no prebuilt downloads. Clone the repository and install the dependencies first:

```bash
git clone https://github.com/vannamhh/lottie-fullscreen-previewer-v5.git
cd lottie-fullscreen-previewer-v5
npm install
```

### Web

```bash
npm run dev      # http://localhost:3000
npm run build    # static files in dist/
```

### macOS app

```bash
npm run macos:build
cp -R "src-tauri/target/release/bundle/macos/Lottie Previewer.app" /Applications/
pluginkit -a "/Applications/Lottie Previewer.app/Contents/PlugIns/QuickLookExtension.appex"
```

Use `macos:build`, not `app:build`. It runs `scripts/postbuild-macos.sh` after the Tauri build, which adds the Quick Look extension and the `.lottie` file icon, signs the app again and creates the `.dmg`.

### Windows app

```powershell
npm run app:build
```

The installers are written to `src-tauri\target\release\bundle\`. The `.lottie` file association is registered by the installer, not by running the `.exe` directly.

The Windows build has not been tested on a real Windows machine.

## Usage

Open a file, then use the control bar or these shortcuts:

| Key | Action |
| --- | --- |
| `Space` | Play or pause |
| `R` | Restart |
| `←` / `→` | Previous or next frame (`Shift` for 10 frames) |
| `[` / `]` | Slower or faster |
| `L` | Loop on or off |
| `+` / `-` | Zoom |
| `0` | Reset zoom and position |
| `Alt` + arrow keys | Move the canvas |
| `F` | Fullscreen |
| `H` | Hide or show the controls |

### Known limitations

- In the macOS app, downloads do not work because its webview ignores browser download links. Use the web version to save converted files and captured frames.
- A `.lottie` file cannot be optimized or converted back to JSON.
- Desktop builds are not notarized or signed with a developer certificate, so macOS and Windows warn about them on other computers.
- Quick Look works for `.lottie` only. Lottie JSON shares its file type with every other JSON file.
- Finder shows a static icon for `.lottie` files, not a thumbnail of the animation.

### Troubleshooting on macOS

If double-clicking a `.lottie` file does not open the app, register it again:

```bash
/System/Library/Frameworks/CoreServices.framework/Frameworks/LaunchServices.framework/Support/lsregister \
  -f "/Applications/Lottie Previewer.app"
```

If another app is the default for `.lottie`, select a file, press `Cmd+I`, choose Lottie Previewer under **Open With**, then **Change All**.

If Quick Look shows nothing, check that macOS lists the extension:

```bash
pluginkit -m -i com.hoangnam.lottie-previewer.quicklook
```

## Project structure

```
src/          React app, shared by the web and desktop versions
public/       Built-in sample animations
src-tauri/    Tauri 2 shell: receives files from the system and passes them to the app
quicklook/    Quick Look extension for macOS (Swift and a small web page)
scripts/      macOS post-build steps and document icon
```

Animations are rendered with [dotlottie-web](https://github.com/LottieFiles/dotlottie-web) by LottieFiles.

## Changelog

### Unreleased

- The app opens with a built-in animation that works offline. The previous samples were loaded from remote files that are no longer available.

### 1.0.0

- First version: web app, macOS app with Quick Look, and Windows configuration.

## Author

Hoang Nam ([@vannamhh](https://github.com/vannamhh))

## License

MIT. See [LICENSE](LICENSE).
