# Game Night

Party games for friends: one phone or online, with chat, calls, friends and 30 games.

## Put it on GitHub Pages
1. Create a repository and upload **everything in this folder** (`index.html`, `manifest.webmanifest`, `sw.js`, both icons).
2. Settings → Pages → deploy from the `main` branch, root folder.
3. Open the link on your phone. The app needs https for the camera, microphone and installing.

## Install as an app
- **Android / Chrome:** tap **Install the app** on the home screen of the app.
- **iPhone / Safari:** Share → **Add to Home Screen**.
- After the first visit, playing on one phone works without internet.

## Your own server (optional, more reliable)
The app uses the free public PeerJS server by default. It is sometimes slow or down. The `server/` folder is a small
replacement that also stores messages for friends who are offline (kept for 7 days, in memory).

1. Create a free account at [render.com](https://render.com) and a **Web Service** from your repository.
2. Root directory: `server`. Build command: `npm install`. Start command: `npm start`.
3. When it is live, open the app with `?server=your-service.onrender.com` once, or use **Server settings** on the home screen.

Free hosting can sleep after a while, so the first connection may take about 30 seconds. Messages in the mailbox are lost
if the server restarts.
