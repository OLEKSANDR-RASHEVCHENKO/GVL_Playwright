# GVL Public Website — Advanced Web UI Test Scenarios

Application: https://gvl.de/
Framework: Playwright + TypeScript
Implementation context: `playwright-mcp-context-gvl.md` (project root)
Scope: public, read-only Web UI testing only.

## General requirements

- Inspect the existing project and the live website with Playwright MCP or CLI before implementation. Use the actual DOM, accessible names, routes and behavior; never invent features or locators.
- Follow Page Object Model and existing custom fixtures. Reuse existing Page Objects and components; extend them only as necessary.
- Implement only the scenario numbers explicitly requested by the user. Do not execute the entire suite automatically.
- Keep scenarios independent. Use `test.step()`, meaningful web-first assertions, and existing tags (`@master`, `@regression`, `@web`, `@end-to-end` where appropriate).
- Handle cookie consent consistently. Do not dismiss arbitrary errors or notifications to hide failures.
- Do not submit real forms, authenticate, modify production data, run load tests, or create API/DB tests.
- If a feature does not exist, report it as not applicable before implementing that part; do not silently pass an empty test. If a required feature is unavailable, report the blocker.
- Keep navigation checks bounded to the discovered public menus and explicitly selected pages; do not crawl the entire domain. Run sequentially or with low concurrency.
- Use existing screenshot, trace and report configuration. Attach additional screenshots at meaningful checkpoints with `testInfo.attach()` when useful.

## 1. Cookie Consent and Notifications

1. Open the homepage in a fresh browser context without saved consent.
2. Inspect whether a cookie banner, modal or other initial notification appears.
3. If a consent banner exists, verify its visible text and available controls against the discovered UI.
4. Select the actual accept-all control, if available, and verify the banner disappears.
5. Reload the page and verify the consent choice persists as expected.
6. In a separate fresh context, test rejection or essential-only consent if supported.
7. If an actual informational popup is present, verify its content and supported dismissal behavior.
8. If browser notification permission is genuinely requested, test the documented permission behavior in an isolated context. Do not grant unrelated permissions or automatically accept unexpected JavaScript dialogs.
9. Capture screenshots of relevant initial and dismissed states.

Expected: consent and supported notifications behave correctly without blocking navigation after dismissal. Report absent notification types as not applicable; do not invent them.

## 2. Complete Main Navigation and Submenus

1. Open the homepage and handle consent.
2. Discover all visible main navigation entries and their nested submenu entries.
3. Record the discovered labels and intended destinations in a reviewable test-data list. Do not use the current link destination as the sole expected result on every run.
4. Open each expandable menu using its actual supported interaction (click, hover or keyboard).
5. Verify the submenu is visible and contains the expected entries.
6. Visit each in-scope public internal destination, verifying its expected URL or route and meaningful page heading/content.
7. Return to the homepage or reopen the menu before the next navigation.
8. Verify supported menu closing behavior and that no overlay prevents further interaction.
9. Classify external, download, mailto and authenticated links separately; do not navigate into authenticated workflows.

Expected: every discovered in-scope menu and submenu entry is covered, with correct navigation and no broken menu interactions. Prefer independent parameterized tests per destination to isolate failures.

## 3. Visual Regression Testing

1. Select stable homepage sections and one or two stable content components after live inspection (for example, header, navigation or a card grid if present).
2. Use a consistent Chromium version, viewport, locale, device scale, fonts and consent state.
3. Wait for the relevant elements, fonts and images to be ready using deterministic conditions.
4. Capture component-level screenshots with `expect(locator).toHaveScreenshot()`; optionally capture a stable page region with `expect(page).toHaveScreenshot()`.
5. If approved reference images already exist, verify that they match the intended component and browser configuration before using them.
6. If no reference exists, generate candidate baselines in a separate explicit baseline-creation run. Report them for human review; they are not approved references yet.
7. Compare subsequent runs against approved baselines. Disable animations and mask only verified dynamic regions where justified. Keep screenshot tolerances small and document any exceptions.
8. Preserve Expected, Actual and Diff artifacts on mismatch. Never automatically update baselines to hide differences.

Expected: stable components match approved reference screenshots. Missing or unapproved baselines are reported as pending review, not as verified visual passes.

## 4. Content Card Validation

1. Locate a real card collection on the public website.
2. Verify the collection is visible and contains the expected minimum number of cards based on a reviewed requirement or fixture.
3. Select stable cards with reviewed reference data containing expected title, destination and other stable fields.
4. Verify each selected card's heading, description, image and link where those fields are part of its actual design.
5. For images that should be loaded, verify successful rendering (for example, naturalWidth greater than zero), including lazy-loading where applicable.
6. Open selected internal card links and verify the destination heading and expected route.
7. Compare stable card components against approved visual references when available.
8. Do not hard-code changing news titles or publication dates as permanent expectations unless a stable reference has been approved.

Expected: selected cards contain correct content, render correctly and navigate to the intended destinations.

## 5. Responsive Design and Mobile Navigation

1. Use existing Playwright projects or isolated viewport configurations for desktop (1440x900), tablet (768x1024) and mobile (390x844).
2. Open the homepage and handle consent consistently for each viewport.
3. Verify the logo, main content and navigation are usable.
4. Open the mobile navigation if present; verify menu and submenu interactions.
5. Navigate to a selected public section and verify the destination content.
6. Check for unintended horizontal overflow and visibly clipped essential controls.
7. Capture screenshots for each viewport; use separate approved visual baselines per viewport if visual assertions are required.

Expected: essential content and navigation remain usable at each tested viewport. Do not claim that viewport emulation is equivalent to testing on a physical device.

## 6. Footer, External Links and New Tabs

1. Open the homepage and locate the footer.
2. Verify expected stable footer sections and links using reviewed reference data.
3. Visit selected internal footer links and verify the intended destination.
4. For selected external links, verify the configured href and expected domain against reviewed data.
5. Where a link is intended to open a new tab, register the popup listener before clicking, verify the resulting URL, and close the tab afterward.
6. Verify mailto and tel link targets without launching external applications.
7. Do not authenticate or perform actions on third-party sites.

Expected: footer links and supported new-tab behavior match their intended destinations.

## 7. Advanced Data-Driven Search

1. Inspect the actual search UI and supported submission behavior.
2. Create or reuse a small reviewed JSON or CSV dataset containing a known valid term, an unmatched term, a term with German umlauts, leading/trailing whitespace, special characters and an empty query.
3. Define expected behavior per row from requirements or reviewed observations, not from assumptions.
4. Generate one independent test per row using the existing DataProvider utility where appropriate.
5. Enter the exact input, preserving empty values, and submit if supported.
6. Verify the appropriate results, empty state or validation message.
7. Verify the page remains usable and does not display an unexpected application error.

Expected: each search input is handled according to its reviewed expected behavior. Use the existing `@datadriven` tag if supported.

## 8. Language Switching

1. Inspect whether the public site offers a language switcher.
2. If supported, open the default language homepage and verify stable reference text.
3. Switch to another available language using the actual UI.
4. Verify the resulting language indicator, URL or document language, and selected translated headings against reviewed expectations.
5. Navigate to one supported content page and verify language consistency where expected.
6. Switch back and verify the original language is restored.

Expected: supported language switching works correctly. If no switcher exists, report the scenario as not applicable.

## 9. Interactive Components

1. Discover actual accordions, tabs, dropdowns or similar interactive components on selected public pages.
2. Verify the initial state of each selected component.
3. Expand or activate each relevant item and verify its associated content.
4. Verify collapse, selection changes or dismissal according to the component's intended behavior.
5. Check keyboard interaction (Tab, Enter, Space or Escape as appropriate) for selected controls.
6. Verify relevant accessible state attributes where present, such as aria-expanded or aria-selected.
7. Capture a screenshot of a meaningful expanded state when useful.

Expected: selected interactive components behave correctly with supported mouse and keyboard interactions.

## 10. Advanced End-to-End Public Website Journey

1. Open the homepage in a fresh context and handle consent.
2. Navigate through a verified main menu and submenu to a public content page.
3. Verify the expected destination heading and route.
4. Interact with a verified content component or card.
5. Return to the homepage and perform a valid search.
6. Open a reviewed matching result and verify its destination.
7. Visit a selected public document link if available and verify the supported open/download behavior without executing downloaded content.
8. Return to the homepage and verify navigation remains usable.
9. Attach screenshots at meaningful checkpoints and verify all required business steps with assertions.

Expected: the complete public user journey works without unexpected errors or production data changes.

## Execution and reporting

- Run only the requested scenarios, initially using Chromium unless the scenario requires multiple viewport configurations.
- Check TypeScript compatibility with the existing project setup.
- Fix only actual automation defects; preserve meaningful assertions and report application defects separately.
- Report created/updated files, discovered menu coverage, test results, blockers, not-applicable features, screenshots and baseline approval status.
- Stop after the requested scenarios. Do not automatically implement the remaining scenarios or update approved screenshot references.
