import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW_OPEN =
  "One star: the planet makes you prove you are human by ";
const REVIEW_MIDDLE =
  "clicking traffic lights, then feeds you curry that tastes ";
const REVIEW_CLOSE = "like the universe apologising.";

const ENTRY = REVIEW_OPEN + REVIEW_MIDDLE + REVIEW_CLOSE;

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = "entry.txt";
const OUTPUT_PATH = OUTPUT_DIR + "/" + OUTPUT_FILE;

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
