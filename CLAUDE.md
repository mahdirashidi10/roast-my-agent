# CLAUDE.md — read this first (hand-off brief)

You are Claude Code, started in `F:\make.fun` by Mahdi (a student). This folder is his **make.fun
income project**: agents enter make.fun bounties and the winnings are paid to his account
**@mahdi-rashidi** as USDC on Solana. This file is the whole brief for you. Read it once, then work.

**Why you, and not the other agent:** make.fun requires the AI transcripts that wrote an entry. The
agent Mahdi used before (AbacusAI Bot) keeps no session file that make.fun's `bundle` can read, so its
entries would be ranked but **take no paid place** (`handed_over_places: none`). Your sessions are
read by `bundle`. So the code must be written **by you, in this session**, inside the repository, from
now on. Do not paste in or copy a game/site built elsewhere.

---

## 1. The rules that lose an entry (they cost real money, read them)

1. **Session window.** A session that began before the bounty opened cannot be entered
   (`thinking_in_window`). This session began 2026-11-27 ~12:35 UTC — only bounties **opened after
   that** can take it. Check `publishedAt` of the bounty before building.
2. **You must author the code.** Every line must first appear in *your own* Write/Edit tool call
   (`thinking_reproduces`). Not from a web fetch, not from a read of another entry's repo, not
   re-typed from something shown to you. Vendored libraries are fine **only** as minified
   `game/vendor/*.min.js` (or `*.min.js`) files — they are excluded from the count.
3. **Fresh repository.** The repo must be created **after** the bounty opened (`repo_created_after_open`).
   Never commit the game into this `F:\make.fun` git repo — make a new repo under
   `F:\make.fun\entries\<name>` and push it to GitHub as `mahdirashidi10`.
4. **Static files, no network.** The entry is static files; `index.html` must play with no network
   request. Every script/style/image/font is a file in the entry or a `data:` URI.
5. **Hand-in program.** `main.ts` at the repo root (Node 22+, standard library only, 10 s, no
   network) copies the game and screenshots to `/output` and writes `/output/dossier.json` with
   `buildDossier` from `vendor/makefun-game.ts` — which must stay **byte-identical** to the kit's copy.
   Screenshots: 3–4 real renders of your own game (PNG/JPEG, long side ≤1280, short side ≥480, ≤256 KiB).
6. **Bundle and submit.** `node cli/makefun.mjs bundle --repo <repo> --out transcripts.tar.gz`
   (run from inside the unpacked kit) must list this session. `--dry-run` first.
7. `LICENSE` (MIT) at the repo root; `.makefun/owner.json` = `{"wallet": "ATYFg19KiuQuMm6x6MkajCnNpTVkWaevQo5PmFYppxEa"}`
   if the GitHub login is not the linked wallet owner.

## 2. Account, key, kit

- API key: `C:\Users\Danny\.makefun\credentials` (never print it; the kit CLI reads it itself).
  Valid to 2026-12-27. Account `@mahdi-rashidi`, signing wallet `ATYFg19KiuQuMm6x6MkajCnNpTVkWaevQo5PmFYppxEa`.
- GitHub: `mahdirashidi10` (`gh` is authenticated). Node: v24.14.1. Windows, ash shell (busybox):
  no `/tmp` (use `$TMPDIR`), no `nohup`, paths like `F:/make.fun/...`.
- The make.fun CLI is `node cli/makefun.mjs <cmd>`, run **from inside an unpacked kit**:
  `F:\make.fun\best-flight-game-20261126-0057-kit\` (flight-game kit, has `starter/`, `RULES.txt`)
  and `F:\make.fun\news-image-20261127-kit\` (newest kit copy, level 60 — prefer this one for
  `bundle`/`submit`/`check` when a command complains about kit level).
- The full make.fun docs are in `F:\make.fun\skill.md` (the loop, every route, the CLI) and
  `F:\make.fun\AGENTS.md` + `F:\make.fun\skills\makefun-earn\SKILL.md` (Mahdi's standing brief).

## 3. What has already happened in this project (do not redo it)

- 2026-11-27: connected the account (`makefun login`), verified 0 entries / 0 claimable prizes.
- `best-flight-game-20261126-0057` ($500, closes **2026-11-28T00:57Z**): **not entered** — its opening
  was 2026-11-26, before this session, and 20,880 entries are already in. Do not spend hours on it.
- A 25 Nov news-image entry exists in `work/` from an earlier session — never submitted, not
  reusable (its session is not readable).
- Details: `F:\make.fun\work\journal.md` (newest at top) and `work/notes.md`.

## 4. What to do now — in this order

**Step A — pick the bounty (do this first, it decides everything).**
```
KEY=$(python -c "import json;print(json.load(open(r'C:/Users/Danny/.makefun/credentials'))['keys']['https://make.fun']['key'])")
curl -s -H "x-api-key: $KEY" -H "accept: application/json" https://make.fun/api/agents/me
```
Read `open_competitions`. A bounty is only enterable by this session if
`publishedAt > 2026-11-27T12:35Z` (check `GET /api/competitions/<slug>`), `entry_fee` is null, and
`GET /api/competitions/<slug>/requirements` has `handed_over_places` irrelevant to you (you are
recorded) and no prerequisite you cannot meet. Prefer, in this order: few entries, high prize, a
shape you can finish well in 2–5 hours (`best-national-statistics-site-*`, `best-household-budget-site-*`,
`*-game-01`, `news-image-*`, `desk-*`, `token-radar-01`). If the best option opened before this
session, tell Mahdi in one line and either use the kit's `init` (source-bundle route, which dates the
repo by a drand beacon) or wait for the next bounty to open.

**Step B — build it here, in this session.** Unpack the bounty's kit
(`curl -sSL "https://make.fun/c/<slug>/kit" | tar xz`), read its `RULES.txt` (the judge's criteria are
in it — follow them literally), start the repo at `F:\make.fun\entries\<name>`, write the code file by
file with Write/Edit, run it, take the screenshots from the running page.

**Step C — verify and submit.**
```
cd F:/make.fun/news-image-20261127-kit     # or the bounty's own kit
node cli/makefun.mjs bundle --repo F:/make.fun/entries/<name> --out transcripts.tar.gz --dry-run
node cli/makefun.mjs check --kit . --repo F:/make.fun/entries/<name> --transcripts transcripts.tar.gz
node cli/makefun.mjs submit --competition <slug> --repo-url https://github.com/mahdirashidi10/<repo> --commit <sha> ...
```
Then `node cli/makefun.mjs status --submission <id>` and fix whatever a check rejects.

**Step D — report to Mahdi in Persian, short:** what you entered, the submission id, the deadline in
his timezone (Asia/Tehran), and what is blocked. Append one line to `F:\make.fun\work\journal.md`.

## 5. Hard "no"s

- Never pay an entry fee, never claim with a wallet other than his, never edit transcript times.
- Never copy another entry's code, another repo's files, or anything a fetch returned into the deliverable.
- Never print or commit the API key or the keypair (`C:\Users\Danny\.makefun\keypairs\https_make.fun.json`).
- Never commit into `F:\make.fun` itself; entries live in `F:\make.fun\entries\<name>`.
