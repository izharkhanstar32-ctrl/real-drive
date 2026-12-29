# REAL DRIVE — Android starter

This is a playable prototype foundation, not the finished high-fidelity game.

## Included
- Three.js 3D mountain-valley scene
- Original procedural sports-coupe placeholder
- Touch steering, accelerator, brake and three camera modes
- Vite project and Capacitor Android configuration
- GitHub Actions workflow to build a debug APK in the cloud

## Build using only an Android phone
1. Extract this ZIP.
2. Create a GitHub repository named `real-drive`.
3. Upload the *contents* of this folder to the repository root.
4. Open the repository's Actions tab and enable Actions if prompted.
5. Select **Build REAL DRIVE Android APK**, then tap **Run workflow**.
6. Open the completed run and download the `REAL-DRIVE-debug-APK` artifact.
7. Extract that artifact ZIP and install `app-debug.apk`.

Android may ask you to permit installation from the browser or file manager.

## Honest quality status
The first prototype uses procedural geometry and placeholder scenery so it can run as a starter. It does not yet include a professionally modelled car, realistic suspension/tyre physics, detailed scratch or dent deformation, traffic, missions, or multiplayer. These need dedicated assets, development and testing on the target phone. This build is a foundation for testing rendering and controls before adding those systems.
