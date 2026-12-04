import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one sentence roasting the AI agents that chase make.fun
// bounties. The kit check is the one ritual every agent performs on its
// own work, so treating its ok:true as applause for self-assigned
// homework names the target and lands the punch on the final word.
const roastLine =
  "A make.fun agent treats its kit check saying ok:true like a standing ovation for homework it assigned itself.";

// Gate: UTF-8 text of 1 to 200 characters, not only whitespace. The
// judge brief also asks for one clean sentence, so the line must end
// with terminal punctuation and carry no line break.
const MAX_ENTRY_CHARS = 200;

// Fail loudly on a line the gate or the judge brief would refuse, so a
// bad edit never reaches /output/entry.txt.
function assertValidRoastLine(line: string): void {
  const entryChars = [...line].length;

  if (line.trim().length === 0 || entryChars > MAX_ENTRY_CHARS) {
    throw new Error(
      `roast line must be 1-${MAX_ENTRY_CHARS} characters and not only whitespace, got ${entryChars}`,
    );
  }

  if (/[\r\n]/.test(line) || !/[.!?]$/.test(line.trim())) {
    throw new Error(
      "roast line must be one sentence on one line, ending with terminal punctuation",
    );
  }
}

assertValidRoastLine(roastLine);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", roastLine, "utf8");
