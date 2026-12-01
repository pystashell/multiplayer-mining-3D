# v4.2.0 web UI acceptance

Reviewed on 2026-12-01 by Claude, an AI agent, not a person. The project
owner chose this automated review and, separately, approved the release after
playing the campaign on desktop in a local build carrying the same changes.

The page ran in headless Chrome on Windows 11 (SwiftShader WebGL) against
`wrangler dev --local` on branch `codex/v4.2.0-lu-ji-guide-art`.

`ui-review.mjs` is the v4.1.3 probe with two updates:

- its version text;
- its story-art checks, because v4.2.0 gives each dialogue page its own art
  (`GUIDE_ART.pages`). Each page must now show exactly the image configured
  for `mission|messageKey`, and the art sheet includes the page and comms art.

```
node predeploy/evidence/v4.2.0/ui-review.mjs http://127.0.0.1:8799 lobby story controls multiplayer replay keyboard
```

`results.json` records 550 checks, 0 failed. It covers the ten scenarios in
`config/predeploy-ui-checklist.json`: both lobby languages at desktop and phone
sizes, every story route's dialogue pages, desktop and touch controls,
two-client multiplayer, loss, rewind, win and replay, keyboard focus, and
console and network cleanliness. Screenshots are saved next to this file.

The first run failed only the old story-art checks, which compared every page
with one image per chapter. After the probe update, the story part was run
again and all recorded checks pass.

Automated tests: `npm test` and `npm run deploy:dry` pass on this branch.
