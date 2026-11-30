# Manual acceptance testing

- [ ] Open un-hashed URL: public homepage first; image loads; Try the planner opens dashboard.
- [ ] Sign in link opens premium login view; registration toggle and password visibility work; guest access works without credentials.
- [ ] At 320, 390, 768, 1024, 1366 and 1440 px: no horizontal scroll; buttons/fields fit; mobile navigation and desktop sidebar work. Test light/dark/system and refresh preference.
- [ ] Default demo ₱100 / 06:25–07:30 → ₱95 mixed option. ₱250 and comfort → direct if feasible. ₱40 → no feasible option. Unavailable train → exclude dependent options. Return direction works.
- [ ] Recovery at Station, ₱60 total and ₱35 already spent → remaining train fare ₱25 with saved assumptions. Adjust departure to current time. Save a feasible plan and check persistence.
- [ ] Log three actual records for same edge, then compare KNN estimates. Edit/delete route and history. Verify current-week actual spending, remaining allowance and planned trips separately.
- [ ] Weekly plan: add two upcoming trips with deadlines and budget; reduce budget to force no feasible plan. Change route/history and recalculate.
- [ ] HTTPS/localhost: wait for cached status, disable network, reload landing, navigate, optimize, log records, reopen and verify local saving. Restore network.
- [ ] Configured Supabase: verify sign-up, confirmation, sign-in, password recovery, logout, guest isolation, opt-in offline data, reconnect sync and two-account RLS isolation. Confirm conflict prompts and that choosing neither copy preserves both. Test expired tokens, failed sync and concurrent edits.
- [ ] Verify all estimates clearly distinguish demo/saved data from actual observations; no claim of live availability.
- [ ] Android wrapper (optional): build debug APK on Android Studio, test install, all WebView interactions, native back behavior, email links and offline storage before distribution.
