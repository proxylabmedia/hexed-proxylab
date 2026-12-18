# Hexed by PrøxyLAB

- The userscript is `hexed.user.js`. Users install and update it from
  https://raw.githubusercontent.com/proxylabmedia/hexed-proxylab/main/hexed.user.js
  (its `@updateURL` / `@downloadURL`).
- Owner's standing instruction: every edit to the script is committed and pushed
  straight to `main` (no branch, no pull request), with `// @version` raised by
  one patch step (e.g. 6.2.9 -> 6.2.10). Then reply with just "done".
- `.github/workflows/bump-version.yml` also raises `@version` automatically after
  any push that changed the script but not its version.
