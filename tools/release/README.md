# Releasing String Theory to Google Play

Everything here is for the owner. The CI builds the signed bundle; you only handle the key, the secrets, a tag and the Play Console.

## How versions work

- **One place sets the version: `"version"` in `package.json`.** The game's Settings, About shows it (tools/build.js writes it in), and the Android `versionName` is read from the same file by `android/app/build.gradle`.
- **`versionCode` always goes up by itself.** In CI it is the workflow's run number (`GITHUB_RUN_NUMBER`), which only ever increases, so every bundle you upload has a higher code than the last. `-PversionCode=N` on the Gradle command line overrides it. A local build with neither gets `1`; local builds are never uploaded to Play.
- To release a new version: change `"version"` in `package.json` (and add a section to `CHANGELOG.md`), commit, then tag `v<version>` (see step 4). CI refuses a tag that does not match `package.json`.

## One-time setup

### 1. Create the upload keystore (one command)

Run this on your own computer, anywhere outside the repo. Pick strong passwords and keep them.

```
keytool -genkeypair -v -keystore upload-keystore.jks -alias upload -keyalg RSA -keysize 2048 -validity 10000
```

It asks for a keystore password, a key password and your name details. Back up `upload-keystore.jks` and both passwords somewhere safe (a password manager and an offline copy). Never commit the file. If it is lost, Play can reset the upload key through support, but it takes time.

With Play App Signing (the default for new apps), Google holds the real app signing key. This is only the upload key.

### 2. Turn the keystore into text

```
base64 -w0 upload-keystore.jks > upload-keystore.b64        # Linux
base64 -i upload-keystore.jks -o upload-keystore.b64        # macOS
```

(On Windows PowerShell: `[Convert]::ToBase64String([IO.File]::ReadAllBytes("upload-keystore.jks")) | Set-Content upload-keystore.b64`.)

### 3. Add the four GitHub secrets

Repository, Settings, Secrets and variables, Actions, New repository secret. Or with the GitHub CLI from this repo:

```
gh secret set UPLOAD_KEYSTORE_B64 < upload-keystore.b64
gh secret set UPLOAD_KEYSTORE_PASSWORD     # paste the keystore password
gh secret set UPLOAD_KEY_ALIAS --body upload
gh secret set UPLOAD_KEY_PASSWORD          # paste the key password
```

| Secret | What |
|---|---|
| `UPLOAD_KEYSTORE_B64` | the base64 text of the .jks file |
| `UPLOAD_KEYSTORE_PASSWORD` | the keystore password |
| `UPLOAD_KEY_ALIAS` | `upload` (the `-alias` you used) |
| `UPLOAD_KEY_PASSWORD` | the key password |

Delete `upload-keystore.b64` afterwards. Until all four exist the release job skips itself (it prints a notice) and nothing is signed.

## Each release

### 4. Tag the version

```
git tag v1.0.0
git push origin v1.0.0
```

(or Actions, Android APK, Run workflow, which builds the same bundle from the branch you pick). The `release` job runs the tests, builds the game, runs `bundleRelease` signed with your upload key, and uploads `string-theory.aab` as a workflow artifact. It never pushes the bundle to a branch. The debug APK job (the `apk` branch) does not run for tags.

### 5. Download the bundle

Actions, the run for your tag, Artifacts, **string-theory-aab**. Unzip it to get `string-theory.aab`. (Artifacts are kept 30 days.)

### 6. Upload it to Play Console

1. Play Console, create the app (name String Theory, Game, Free; the package name `com.robleemedia.stringtheory` is permanent).
2. Testing, Internal testing (or Closed testing), Create new release. Accept Play App Signing when asked. Upload `string-theory.aab`. Release notes: copy the matching section of `CHANGELOG.md`.
3. Main store listing: paste from `store/listing.md`; icon `store/icon-512.png`; feature graphic `store/feature-graphic.png`; screenshots from `store/screenshots/` (see the end of `store/listing.md` for which folder is which).
4. App content: privacy policy URL (below), ads: none, app access: all available, content rating: answers in `store/content-rating.md`, target audience, data safety: no data collected or shared, financial features: none.
5. A personal developer account created after November 2023 must run a closed test with at least 12 testers for 14 days before applying for production. Start it early.

## The privacy policy needs a public address

`store/privacy.html` is a plain page with no scripts. Replace `CONTACT_EMAIL` (it appears once, in the Contact line, as the mail link and its text):

```
sed -i 's/CONTACT_EMAIL/you@example.com/g' store/privacy.html
```

Then host it at an open https address. Pick one:

- **GitHub Pages from a small public repo (simplest).** Create a public repo, for example `string-theory-privacy`, put `privacy.html` in it as `index.html`, then Settings, Pages, Deploy from branch `main`, folder `/`. The address is `https://<your-github-name>.github.io/string-theory-privacy/`.
- **GitHub Pages from this repo.** If this repo is public you can serve it: copy `store/privacy.html` to `docs/privacy.html`, then Settings, Pages, branch `main`, folder `/docs`. The address is `https://<your-github-name>.github.io/string-theory/privacy.html`. (This publishes everything in `docs/`, which holds design notes, so the small separate repo is tidier.)
- **Your Rob Lee Media website.** Upload the page as, for example, `https://<your site>/string-theory/privacy`. Any host works if it is a normal public web page over https with no login. Google does not accept a PDF.

Then do both of these:

1. Paste the address in Play Console, App content, Privacy policy.
2. Put the same address in **`ST.PRIVACY_URL`** at the top of `src/ui.js` (one line, empty now). Google wants the policy linked inside the app. While it is empty, Settings, About, Privacy shows the policy text in the game; once set, that row opens the address in the phone's browser. Commit, bump the version, tag a new release.

## Things to check before the first production release

- **Saves survive a reinstall (Android backup).** The manifest includes the WebView's local storage (`app_webview/Default/Local Storage`) in cloud backup and device transfer (`android/app/src/main/res/xml/data_extraction_rules.xml` for Android 12+, `backup_rules.xml` for older). To test on a device or emulator with the Google backup on: play, then `adb shell bmgr backupnow com.robleemedia.stringtheory`, uninstall, install again (from Play internal testing, or `adb install`), open: your save slot should be there. If it is not, report it; the paths in those two files are the thing to adjust. The game's address inside the app must stay `https://localhost` (Capacitor's default; `capacitor.config.json` has no override), or restored saves would not be found.
- **Large screens.** On tablets, foldables and Chromebooks the game rotates and resizes. Phones stay upright. Try it on a tablet or the Android Studio resizable emulator.
- **Audio rights.** All sound and music were generated on an ElevenLabs Creator plan, which licenses them for commercial use (confirmed by the owner). The credit "Sound and music made with ElevenLabs" is in the game (Settings, About) and the store text.
- **Licences.** The three typefaces (SIL Open Font License) and three.js (MIT) ship with the game, and their full text can be read in Settings, About, Licences.
- **No native code.** The bundle has no `.so` files, so Play's 16 KB page-size and 64-bit rules are met. The release job prints a count of `.so` files in the bundle as a check.

## Regenerating the store assets

```
node tools/android-icons.js                # launcher icons, themed (monochrome) icon, store/icon-512.png
python3 tools/feature-graphic.py           # store/feature-graphic.png (from store/feature-graphic.html)
python3 tools/store-shots.py               # store/screenshots/* from the real game in headless Chrome (several minutes)
python3 tools/store-shots.py phone         # one set; add --only=boss,hideout for chosen moments
```
