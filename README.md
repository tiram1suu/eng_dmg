# English Dictionary for macOS

A private, offline dictionary-search app for Mac.

## How it works

1. Download the dictionary PDF from the original link below.
2. Open English Dictionary.app.
3. Click Choose PDF and select the downloaded file.
4. The app extracts the text locally and stores a searchable index on this Mac.
5. After the first import, searching works offline. You can save words and export your vocabulary list.

**The PDF itself is not included in this public repository or in the DMG.** The linked file's redistribution rights have not been established. The app only processes a PDF that you choose on your own Mac; it does not upload the file.

Original PDF link: https://s3.amazonaws.com/zcom-media/sites/a0iE000000LhWtrIAF/media/mediamanager/largedictionary.pdf

## Build the DMG

1. Open the Actions tab.
2. Choose Build macOS dictionary.
3. Click Run workflow.
4. When the build finishes, download the English-Dictionary-macOS artifact and unzip it to get the DMG.
5. Open the DMG and drag English Dictionary to Applications.

The app is a universal build for Apple Silicon and Intel Macs. It is not signed/notarized with an Apple Developer ID, so macOS may show an unidentified-developer warning.

## Local development

Requires Node.js 22.

```bash
npm install
npm start
```

Build locally on macOS:

```bash
npm run dist
```