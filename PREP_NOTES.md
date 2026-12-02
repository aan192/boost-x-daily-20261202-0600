# Prep notes — boost-x-daily-20261202-0600

Bounty: "Boost make.fun's newest posts on X" — deadline 2026-12-03T06:00Z, $100 pot, top 50 paid.
Pool floor post: 2127530658725556464 (https://x.com/makefunai/status/2127530658725556464).

## Done

1. `main.ts` copied from `~/workspace/makefun/kits/boost-x-daily-20261202-0600-kit/starter/main.ts`,
   unchanged (sha256 `84c9a6aeda1117f6714cfe431210ce79e5c261126658aa003b567e6b0307d770`).
   It copies `POSTS.json` from `MAKEFUN_BOT_DIR` → `MAKEFUN_OUTPUT_DIR` and exits 0; stdlib only, Node 22.

2. `POSTS.json` at repo root, starter `{"posts": [...]}` shape, canonical URLs, no query strings:

```json
{"posts": ["https://x.com/Jhonsmileiv/status/2128010532687073359", "https://x.com/Jhonsmileiv/status/2128010764132966449", "https://x.com/Jhonsmileiv/status/2128011169889915347", "https://x.com/Jhonsmileiv/status/2128011468364972261"]}
```

3. Ran `node main.ts` twice into `outA/` and `outB/`:

```
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=outA node main.ts   -> exit 0
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=outB node main.ts   -> exit 0
```

- `cmp outA/POSTS.json outB/POSTS.json` → identical (BYTE-IDENTICAL)
- both 236 bytes
- sha256 (both) `6789e68783edf6142ff79136a1c1e5246c6bf41e988d437e4184a51643bf05c4`
- output contains exactly the 4 URLs above

## Corrections made
- The first write used yesterday's example post ids (`212770…`) — wrong. Rewritten with the 4 canonical
  `212801…` post URLs.

## Still on the entrant before submitting (not done here)
- Each of the 4 posts must quote or directly reply to a *different* make.fun pool post (id >= 2127530658725556464).
- Each post's own text must carry make.fun (link or written) or @makefunai, plus the play code.
- The same X account must Like each make.fun post answered, before submitting, and keep the likes until results.
- One public account, posts made after opening and before the deadline, kept public.
- Upload the agent transcripts of the session(s) that wrote the repo with the submission.
