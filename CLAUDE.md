# Hexed by PrøxyLAB

- The userscript is `hexed.user.js`. Users install and update it from
  https://raw.githubusercontent.com/proxylabmedia/hexed-proxylab/main/hexed.user.js
  (its `@updateURL` / `@downloadURL`).
- Owner's standing instruction: every edit to the script is committed and pushed
  straight to `main` (no branch, no pull request), with `// @version` raised by
  one patch step (e.g. 9.0.1 -> 9.0.2). Then reply with just "done".
- GitHub's raw link is cached for up to 5 minutes per region. After pushing,
  wait 5 minutes (and confirm the link serves the new @version) before
  replying "done", so the owner's Update button finds the new version.
- The @name is "Hexed 9.0 by PrøxyLAB" and @version counts up from 9.0.0
  (9.0.x): managers only update when @version rises, so never lower it.
- `.github/workflows/bump-version.yml` also raises `@version` automatically after
  any push that changed the script but not its version.
- Bongs: purple only, two designs (0 = beaker, 1 = straight tube). During a
  hit the mouthpiece tip must touch the avatar's mouth exactly (check it in a
  test, e.g. the tip's screen point vs MOUTH), and the bong's angle must not
  change when adjusting this.
- After every push, always give the owner the "forced link": the script at
  that exact commit, https://raw.githubusercontent.com/proxylabmedia/hexed-proxylab/<short-sha>/hexed.user.js
  (it is never stale, unlike the cached main link).
