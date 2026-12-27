# CLAUDE.md

The launch page and the commercial for INVISIBLE INK, a fictional soda. Read this before changing the page or the share image.

## Where things are written

| Topic | File |
|---|---|
| Layout, commands, URL hashes, how assets were made, deploy | `docs/development.md` |
| Words: the formula, the lines in use, words not to use, how to change a line | `.claude/rules/copy.md` |
| Look: colour, type, motion, controls, the share image | `.claude/rules/visual.md` |
| What the repo is, for visitors | `README.md` |

Read `docs/development.md` before the first change in a session. Each fact lives in one file: link to it, do not copy it.

## How to work here

- `README.md` is for visitors and is about the drink. Notes for people who edit the repo go in `docs/development.md`
- Reply to the user in Japanese. Code comments, commit messages, console messages and docs in this repo are in English. The page itself is in Japanese with English sub-lines
- After a visual change, run `npm run shots` (and `npm run shots:opening` if the opening or the flood changed), look at the shots, fix what you see, then report. Delete `out/` when done
- After changing `source/og.html`, run `npm run og` and look at `site/og.jpg`
- You cannot hear sound and you see motion only as still frames. Say so, and ask the user to check sound and motion
- Changing a word on the page is the user's call. Follow `.claude/rules/copy.md`
- Sizes, colours and positions are yours to decide. Follow `.claude/rules/visual.md`, pick what you think is best, and report it with the reason

## Commits

- Commit and push only when asked. `npm run deploy` publishes the page: run it only when asked
- Commit messages are in English: one line, imperative, saying what changed (for example `Add the opening tapes to the page`)
- No attribution lines for an AI tool in commit messages or pull request bodies (`Co-Authored-By`, `Generated with`)
- Before a commit, run `git status` and add the changed paths one by one

## What must not be committed

- Personal names, user names, host names, email addresses and absolute paths. Write paths relative to the repo root
- API keys, tokens and `.env` files
- Screenshots in `out/` and `node_modules/` (both are in `.gitignore`)
- Before a commit that adds a file, search the added files for the items above, binary files included

## What must be committed

- Every file the page and the tools need, so a fresh clone works after `npm install`: everything under `site/`, `source/`, `commercial/` and `tools/`
- When a new asset is added, check that `.gitignore` does not match it (`git check-ignore -v <path>`)
