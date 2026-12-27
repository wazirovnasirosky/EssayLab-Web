# EssayLab-Web

**[Open EssayLab — The Architecture of Thought](https://wazirovnasirosky.github.io/EssayLab-Web/)**

This repository hosts the compiled EssayLab PWA for GitHub Pages. Version 0.4.0, build `406c45436bd0`. The browser stores your library on your device. No sign-in is required. Anyone can open the app. Never commit your own essays or backup files here.

## Install on iPad

1. In Safari, open the app above. Tap **Share → Add to Home Screen**. Enable **Open as Web App** if offered and tap **Add**.
2. Open the new icon while online. Under **Settings → Offline installation**, choose **Prepare EssayLab for Offline Use**. Wait for **Offline ready** and verify the resources.
3. Test by reopening the icon in airplane mode. Keep an external backup. Browser storage can be cleared.

## Moving an existing library

The old address, Safari and the installed app can have separate storage. From the installation with your essays, use **Import and export → Backups → Library backup**. Save the .essaylab-backup file in Files. Launch the new Home Screen icon and open **Import and export → Import**. Select your backup and choose **Merge as copies**. Verify writing, diagrams and attachments in the new app before retiring the old icon.

## Release contents

Publish all application files together and retain their paths. The service worker verifies the offline resources by file hash. The license notices are in [THIRD-PARTY-NOTICES.txt](./THIRD-PARTY-NOTICES.txt) and the [font license](./fonts/LICENSE.txt). The `.nojekyll` file bypasses static-site transformation.
