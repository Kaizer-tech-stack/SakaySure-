# SakaySure v0.9 — consolidated development release

AI-assisted personalized commute and transportation budget optimization for students. Built with HTML, CSS and standard (Vanilla) JavaScript. This cumulative release replaces the v0.1 starter and desktop patch; no frontend framework or production Node server is required.

## Quick start (VS Code)

1. Extract the ZIP and open the `SakaySure` folder in VS Code.
2. Right-click `index.html` → **Open with Live Server** (Ritwick Dey extension), or run `python3 -m http.server 5500` from the project folder.
3. Open the local website. The public landing page appears first. Select **Try the planner** to enter as guest. Account sign-in is intentionally disabled until a Supabase project is configured.
4. Example: outbound, ₱100 budget, 06:25 departure, 07:30 arrival, Balanced. With unchanged sample data, the mixed private-car/train journey costs an estimated ₱95 and takes 55 minutes. This is fictional demonstration data.
5. Choose My route to edit connections (the endpoint names are currently `Home area` and `Campus`). Include walking legs, transfers, current quotes, and service times where known. Record actual connection times in History. Three or more observations of the same edge enable KNN; fewer use saved estimates.
6. In Budget, enter the weekly allowance and add remaining trips dated today through Sunday. Specify deadlines, priorities, and importance; Optimize week allocates the remaining allowance across 1–14 feasible journeys. It uses a rank-based multiple-choice knapsack, not a forecast of live fares.
7. In Home, use the recovery panel to choose the current stop and already-spent fare; change the departure to your current time, mark unavailable connections and optimize again.

## What changed

- v0.1 foundation + desktop layout retained and refined; new public homepage and sign-in/register/reset screens; original locally stored SVG city-transit artwork; light/dark/system themes and selective frosted glass.
- v0.2–0.3: preference-aware DFS/MCDM, KNN prediction, editable routes, save last plan, weekly allocation and recovery.
- v0.4: service-worker precache of local app resources; IndexedDB guest storage; local predictions and calculations. First visit online and successful cache required.
- v0.5–0.6: actual Supabase Auth REST integration, email verification/recovery handling, separate account snapshot with RLS SQL and revision-based synchronization. Requires your own Supabase configuration; no fake accounts/password storage.
- v0.9: tests and Android packaging configuration. This is a development release, not a verified production or hackathon final deployment.

## Connect real Supabase authentication

1. Create a project in Supabase. In SQL Editor, run `database/schema.sql`, then `database/policies.sql`. This creates one account-owned JSON snapshot table (`commute_state`) rather than the originally proposed multi-table schema; simplifies atomic synchronization for the prototype. RLS is mandatory.
2. Copy your Project URL and **publishable** key (or legacy anon key) into `js/services/config.js`. Never use a secret or service-role key in browser code. Do not share your password or project admin credentials.
3. Enable email/password authentication in Supabase. In Authentication URL configuration set the Site URL and allow the exact local and deployed URLs (for example `http://127.0.0.1:5500/` and `https://USERNAME.github.io/SakaySure/`). Use the exact path Live Server shows. Keep email confirmation enabled; configure email delivery/SMTP as needed. Email links use the standard implicit token fragment; a custom email template or PKCE-only flow needs additional handling. Google OAuth is not included.
4. Reload, sign up with an email you control, confirm email if required, sign in, and test logout and recovery. Real cloud integration has not been exercised because no Supabase project credentials were supplied.
5. In Budget → Account & data, use Sync now to explicitly sync. The app also attempts synchronization after edits and reconnection. Cloud conflicts are held for user review instead of silently overwriting. Choosing a copy replaces the complete other snapshot; there is no per-record merge. Verify two-device conflicts and RLS with separate test accounts before production.
6. Guest data stays separate from account data. There is no automatic guest-to-account migration. Account offline storage is opt-in for private devices; sign-out removes the current account's local snapshot and tokens. Without the opt-in, unsynchronized account edits are held in memory and may be lost on refresh. Browser storage is not a secure vault; avoid exact addresses or other sensitive information. On a shared device use guest mode, log out and clear local data. Local session metadata/tokens can be stored when opted in; passwords are never stored. Use HTTPS in deployment.

## PWA and mobile testing

Visit via HTTPS (GitHub Pages) or localhost, wait for the offline-ready footer. On Android Chrome use Install app/Add to Home screen if offered; on iOS Safari use Share → Add to Home Screen. Switch airplane mode on, disable Wi-Fi, reopen and compare routes, log a trip and check persistence. Restore internet and test sync for a configured account. Browser may evict storage. Online traffic/fare/map data and ride booking are not integrated; all options are estimates. A local LAN HTTP address may display the UI but won't generally support a service worker.

## Android APK (optional build, not included as a compiled binary)

The same website is installable as a PWA. For a native Android wrapper, `capacitor.config.json` and `scripts/prepare-web.mjs` are provided. Install Android Studio, an Android SDK and the JDK supported by the Capacitor release on your machine. Use a compatible set of Capacitor packages (same major version):

```sh
npm install @capacitor/core @capacitor/android
npm install -D @capacitor/cli
npm run prepare:web
npx cap add android
npx cap sync android
npx cap open android
```

After `cap add android` the first time, repeat `npm run prepare:web` and `npx cap sync android` after web changes. In Android Studio use Build APK(s) for a debug APK, or configure your own signing key for a release build. Keep signing credentials private. Native wrapper build, deep links for email confirmation/recovery, icon/splash configuration, and WebView offline/auth tests are not verified or completed here; browser/PWA is the supported initial path. Android Studio and SDK were unavailable in the generation environment, so no APK was compiled.

## Deploy the website

Push source to your GitHub repository. In Settings → Pages, deploy the branch/root containing `index.html`. Use the resulting HTTPS URL. Add it to the Supabase Auth allowed redirect list. The project uses relative URLs. The service worker cache version should be incremented on updates. Do not publish private data or secrets.

## Tests

Run `npm test` with a recent Node.js version (no npm dependencies required for web tests). Tests cover route combinations, constraints, KNN fallback, return trips, weekly allocation, mid-trip recovery and mocked sync conflict behavior. Static module/HTML/cache checks were performed. Full browser automation was blocked by local network restrictions (`ERR_BLOCKED_BY_ADMINISTRATOR`), so test all flows on your actual laptop and phone. See `docs/testing-guide.md`.

## Limitations

Prototype with editable fictional transport data; no real-time map/traffic/ride quotes, booking, or transportation supply guarantees. Fixed demo endpoint names. KNN uses nearest personal historical samples, not a trained citywide model, and accuracy has not been established. Reliability is based on service checks and history, not calibrated arrival probability. Weekly rank scoring assumes user-specified priorities and does not reserve money for omitted trips. The interface uses local system fonts and original inline SVG icons (rather than an external font or icon CDN). No backend hosting or Supabase account has been created. No APK is bundled.
