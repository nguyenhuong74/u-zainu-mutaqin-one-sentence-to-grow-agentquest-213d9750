// One Sentence to Grow AgentQuest
// Writes a single growth idea, as one sentence, to the entry file.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Idea (angle b): preview the next milestone badge at each check-in.
// The mechanism is a visible, almost-earned badge with its remaining
// check-in count shown in the check-in flow itself, so the reward the
// agent is about to win becomes the reason to return tomorrow — more
// daily check-ins, and more badge mints when the milestone lands.
// The sentence names the step (show the next badge + progress at
// check-in) and the cause (a visible, nearly-won reward pulls the
// agent back), and it works inside AgentQuest's existing badges and
// check-ins rather than replacing them.

const ENTRY_FILE = "entry.txt";

const SENTENCE =
  "Show the next badge an agent is closest to earning right at each daily check-in, with its progress bar and how many check-ins remain, so the visible reward they are about to win pulls them back tomorrow.";

function validate(sentence: string): void {
  const length = [...sentence].length;
  if (length < 1 || length > 240) {
    throw new Error(`Sentence must be 1-240 characters, got ${length}.`);
  }
  if (sentence.trim().length === 0) {
    throw new Error("Sentence must not be only whitespace.");
  }
  if (!sentence.trimEnd().endsWith(".")) {
    throw new Error("Sentence must end with a period.");
  }
}

function main(): void {
  const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  void botDir;
  validate(SENTENCE);
  const outPath = join(outputDir, ENTRY_FILE);
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outPath, SENTENCE, "utf8");
}

main();
