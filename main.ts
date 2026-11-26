// One Word, One Username, One Reward
// The entry is a single make.fun username: one word, nothing else.
import { mkdirSync, writeFileSync } from "node:fs";

const username = "arkanjak";

// The gate takes 1 to 30 characters, one word, no padding.
if (!/^\S{1,30}$/.test(username)) {
  throw new Error("username must be one word of 1 to 30 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", username, "utf8");
