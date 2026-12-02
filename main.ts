// The sun has kept this customer indoors for centuries; the pitch offers him the dullest daylight morning as the reward.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "After 400 years dodging the sun, one bottle of undead-tested SPF 50 sunscreen buys you what immortality never could: queuing for the morning bus like everyone else.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
