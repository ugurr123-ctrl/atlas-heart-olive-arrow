
Android internal testing: prepare mobile assets with `VEIRA_ANDROID_TEST=1` before `cap sync android`. This produces a package-only release-channel flag: Android test builds unlock all templates/Astro, hide the subscription dialog, and block every billing entry point. The checked-in default is false, so iOS and regular release preparation retain store-backed Premium. Test-channel packages must never be promoted to production; prepare a fresh release package instead.


## Background audio and reminders

Native audio uses pinned `@capgo/capacitor-native-audio` 8.6.0 with bundled looping WAV tones and MP3 ambience. `native-audio.js` owns the serial playback queue and coordinates both layers, remote pause/stop and interruption. `background-config.mjs` enables iOS root `UIBackgroundModes=audio` and Android foreground media playback/wake-lock permissions; prepare runs it for existing projects and Codemagic runs it after adding iOS. Run it after generating an Android project too. Capacitor sync registers the plugin and its media service. Android Play Console may require a foreground media playback declaration for the next uploaded bundle.

Reminder schedules use LocalNotifications on-device repeating calendar triggers. Users grant notification permission and enable morning/evening reminders in Settings. Launch/foreground restores missing enabled reminders without prompting or duplicating them. Notification text remains on device. Android force-stop, device notification settings and battery policies can affect delivery; force-closing iOS ends audio. Background sleep-timer execution is not device-verified.

Validation: Android debug assemble, native bridge contract tests for configure/loop/stop and repeating reminders, browser audio/regression checks. iOS archive and locked-device playback/notifications must be verified on a new TestFlight build; Windows cannot run Xcode.
