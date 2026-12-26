# Reformer

A remote-controlled workout guide for the PAETA PR07, built for a Fire TV Stick.

| File | What it is |
|---|---|
| `moves.js` | Every move, spring setting, cue, video and profile name. Edit this one. |
| `app.js` | Screens, remote, timer, drawings |
| `index.html` | Page and styles |
| `android/` | The small TV app that opens the page full screen |
| `.github/workflows/build-tv-app.yml` | Builds that TV app on GitHub |

## Try it on a computer
Open `index.html`. Arrow keys move, Enter selects, Esc goes back.

## Put it on the TV
1. Push this folder to a GitHub repo named `reformer` and turn on Pages (Settings > Pages > main, root).
2. Open the Pages address in a browser. If it is not `https://ryanmarquardt.com/reformer/`,
   change `app_url` in `android/app/src/main/res/values/strings.xml` and push again.
3. On GitHub, open Actions > Build TV app > latest run, and download `reformer-tv-app`. Unzip it.
4. Run `adb connect <fire-tv-ip>:5555`, then `adb install reformer.apk`.

After that, changes to the page only need a `git push`. Close and reopen the app to see them.

If you ever rebuild the TV app itself, run `adb uninstall com.ryanmarquardt.reformer` first.
That erases the workout history and spring changes saved on the stick.

## Add a video
Add this to a move in `moves.js`: `video: { id: 'YOUTUBE_ID', start: 42, end: 60 }`.
Videos need the page served from a web address, so test them on Pages, not by opening the file.
