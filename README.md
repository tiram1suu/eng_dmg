# Design University for macOS

An offline desktop wrapper for the Design University course website.

## What works offline

- Course lectures and text content
- Images bundled into the app at build time (when the source image is downloadable)
- Existing local study tools, quizzes, glossary, portfolio and notes
- Progress and notes saved in the app's local storage on this Mac

Cloudflare AI requires an internet connection and is not included as an offline model. The built-in study coach works locally.

## Build the DMG

1. Open the **Actions** tab in this repository.
2. Choose **Build macOS app**.
3. Click **Run workflow** and wait for the job to finish.
4. Open the completed workflow run and download the **Design-University-macOS** artifact.
5. Unzip the artifact to get the `.dmg`, open it, and drag **Design University** into Applications.

The workflow downloads the latest `index.html` from [tiram1suu/eng_d](https://github.com/tiram1suu/eng_d) and bundles its image resources before packaging.

## Local development

Requires Node.js 22.

```bash
npm install
npm start
```

To build locally on macOS:

```bash
npm run dist
```

## macOS security note

The generated app is not signed or notarized with an Apple Developer ID. macOS may show an unidentified-developer warning. For personal use, use Finder > Control-click the app > Open, then confirm. Do not bypass this warning for apps from sources you do not trust.