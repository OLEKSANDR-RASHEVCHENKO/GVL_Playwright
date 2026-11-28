# GVL Expert — site-grounded test cases

Scope: public https://gvl.de/ only. Read-only tests. Follow root playwright-mcp-context-gvl.md and POM. These cases are grounded in retrieved site pages dated 24 November 2026; interactive behavior is expected, not executed or verified. Before coding each case, inspect the live browser with Playwright MCP/CLI and refine exact locators and unsupported controls. Do not infer a passing result. Never submit real forms, enter authenticated portals, or load-test production. Run one requested case at a time.

## EXP-001 — Vimeo consent and playback
Source: https://gvl.de/kuenstlerinnen
Precondition: fresh browser context, German homepage.
1. Open homepage; click `Ich bin Künstler*in`; assert pathname `/kuenstlerinnen` and artists heading.
2. Click `Erklärvideo`; assert the explanatory video section is reached.
3. Verify placeholder, `Video per Klick laden` and Vimeo privacy notice. Capture consent screenshot.
4. Click the loading control; expect embedded player to become ready.
5. Start playback; verify actual playback position increases using supported media state or player events, not merely a changed icon.
6. Pause; verify paused state and stable position across bounded observations. Resume and verify progression again.
7. Where supported, seek, mute/unmute, adjust volume and verify corresponding state; check fullscreen only when browser supports it.
8. Attach player screenshot and relevant diagnostics. If iframe state is inaccessible, report the limitation rather than inventing success.

## EXP-002 — Artist section navigation and card integrity
Source: https://gvl.de/kuenstlerinnen
1. Homepage → `Ich bin Künstler*in`.
2. Exercise section links individually: `Erklärvideo`, `Über uns`, `Wen die GVL vertritt`, `Vergütung`, `Ihre Vorteile`, `Online-Wahrnehmungsvertrag`, `Weiterführende Links`, `Kontakt`.
3. For each link, verify the corresponding section is reached, is visible without being obscured by sticky UI, and has the appropriate heading/content. Verify keyboard activation for representative links.
4. In `Alles rund um die GVL` inspect every card: heading, description, link target, and image if present. Test internal destinations and return to artists page. For portal/registration targets validate link attributes only.
5. Capture section and card-grid screenshots; compare with approved component baselines only, masking genuinely dynamic content. Report any overlap or clipped text.

## EXP-003 — All homepage audience links and quick links
Source: https://gvl.de/
1. On homepage, exercise each audience link: `Ich bin Künstler*in`, `Ich bin Hersteller*in`, `Ich bin Veranstalter*in`, `Ich bin Erb*in`, `Ich bin international aktiv`, `Ich bin Rechtenutzer*in`.
2. Verify each destination matches its audience and browser Back returns to homepage. Record actual destinations during inspection.
3. In `Schnell finden`, exercise FAQ, Dokumente, Publikationen and Pressemitteilungen. Verify corresponding destination heading and content. Verify portal and contract link targets without entering authenticated or submission workflows.
4. Inspect actual main menu navigation tree; save a reviewed inventory of labels and destinations. Exercise every internal menu/submenu item, including hover or expansion when supported. Do not derive expected inventory from the same test run alone.
5. Check for failed navigation, unexpected redirects, keyboard focus and mobile menu behavior. Capture open menu screenshots on desktop and mobile.

## EXP-004 — FAQ navigation and interactive answers
Source: https://gvl.de/gvl/ueber-die-gvl/haeufig-gestellte-fragen
1. Homepage → `Schnell finden` → `FAQ`; assert FAQ heading.
2. Exercise `Zum Künstler FAQ`, `Zum Hersteller FAQ`, `Zum FAQ Internationales`, `Zum FAQ Rechtenutzer`, `FAQ zu Steuern` separately.
3. Verify each destination corresponds to the selected category and contains questions and answers. If accordion controls exist, expand and collapse each, check answer visibility, aria-expanded and keyboard support; otherwise verify the actual presentation and record accordion as not applicable.
4. Return to FAQ overview between categories. Capture representative expanded state.

## EXP-005 — PDF document integrity
Source: https://gvl.de/gvl/aktuelles-und-allgemeines/aktuelle-news/aktuelle-news/aktuelle-news/dokumente-und-formulare
1. Homepage → `Schnell finden` → `Dokumente`; assert `Dokumente und Formulare` heading.
2. Locate `GVL Allgemein` and `Wahrnehmungsverträge Muster`; expand only if actual controls require it.
3. Open `Liste der Gesellschafter`, `GVL - Gesellschaftsvertrag Stand 02.12.2024`, `Wahrnehmungsvertrag Künstler*innen - Muster` individually.
4. Handle actual browser behavior (download, tab, or inline PDF). Verify successful response, PDF signature, nonempty bytes and file type. Compare displayed size with actual size only using appropriate rounding and units. No exact byte assumptions.
5. Save temporary downloads as test artifacts if needed; clean up. Do not start online contracts.

## EXP-006 — Producer tutorial media matrix
Source: https://gvl.de/video-tutorials-herstellerinnen
1. Open the verified public URL directly; assert `Video Tutorials Hersteller*innen` heading. Homepage route is not established; discover and document it if available.
2. Parameterize over `Tutorial Rechteinhaberschaft ändern`, `Tutorial Repertoire melden`, `Offene Nutzungen claimen`.
3. In a fresh context for each tutorial, scope the consent control to its section; load the selected video only and verify correct player readiness.
4. Apply EXP-001 playback, pause/resume and supported media-state checks. Verify interacting with one player does not unintentionally activate another if independent players are present.
5. Attach screenshots and media diagnostics individually.

## EXP-007 — Homepage visual regression and responsive layout
Source: https://gvl.de/
1. Open at 1440x900, 768x1024 and 390x844 in separate contexts.
2. Verify audience links, Aktuelles, Schnell finden, Über uns and footer remain reachable; check horizontal overflow, clipped controls, card collisions and keyboard focus.
3. Capture stable header, audience-link group and quick-link grid screenshots. Exclude changing news and dates from static comparisons.
4. Use toHaveScreenshot with reviewed browser/viewport-specific baselines. First baseline generation requires approval; never automatically update on failure. Attach actual/expected/diff.

## EXP-008 — Public page resilience and browser diagnostics
Sources: homepage, artists page, FAQ and documents URLs above.
1. Subscribe to pageerror, console and failed-request events before navigation. Navigate through verified internal links; collect diagnostics and assert key content renders.
2. On a separate fresh context, simulate offline mode locally; check browser or application failure state without assuming a custom error page. Restore network and reload; verify the expected heading and links recover.
3. Optionally intercept one verified nonessential image request locally, check remaining page usability, then remove intercept and verify restored resource. Do not generate server-side failures.
4. Distinguish third-party, intentional, and application-owned errors; attach trace and diagnostics. Repeat in configured browsers individually where supported.

## Implementation rules
Use verified locators, independent tests, test.step, existing fixtures and reusable POM components. Use bounded expect.poll or supported events for asynchronous media; no arbitrary sleeps. Report unsupported or blocked assertions explicitly. Type-check and run only the requested case. Capture screenshots and traces without leaking sensitive information. Do not automatically accept new visual baselines. No API suite, database suite, or real submissions.
