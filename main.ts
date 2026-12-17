// Cron Job Confessions — entry program.
// Writes the one-line excuse to /output/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I didn't run every minute. I ran a month of standups in advance so future me could take a vacation.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
