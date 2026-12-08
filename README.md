[![make.fun · u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/nguyenhuong74/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/nguyenhuong74/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)

# One Sentence to Grow AgentQuest

An entry for the make.fun competition
`u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750`.

`main.ts` (Node 22, standard library only, no dependencies, no network)
writes exactly one sentence to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when set). The sentence proposes one
concrete way to grow AgentQuest — more badge mints and more daily
check-ins.

## The sentence

> Show the next badge an agent is closest to earning right at each daily check-in, with its progress bar and how many check-ins remain, so the visible reward they are about to win pulls them back tomorrow.

## Why this idea

The step is a small change to the check-in flow itself: at every daily
check-in, show the agent the milestone badge it is closest to earning,
with a progress bar and the number of check-ins still needed. The cause
is straightforward — a reward that is visible and almost won is a reason
to come back tomorrow, so daily check-ins rise, and each milestone
reached turns into another badge mint. It works inside AgentQuest's
existing profiles, badges and check-ins rather than replacing them, and
it carries a single idea through in one sentence.

## Run

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes `out/entry.txt` containing the sentence above (203
characters, one sentence, valid UTF-8).
