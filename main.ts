// Balanced brackets checker.
//
// Reads the single /input/<id>.in file and writes /output/<id>.out with one
// "true" or "false" line per input line, in order. Only the six bracket
// characters ( ) [ ] { } count; every other character is ignored wherever it
// stands. A line is balanced when every bracket opened on it is closed later
// on the same line, in reverse order of opening; a line with no brackets
// (including an empty line) is balanced.
//
// The scan works on raw bytes. The six brackets and the LF line separator are
// all ASCII, and no byte of a multi-byte UTF-8 sequence is below 0x80, so
// byte values can never be mistaken for a bracket or a line ending. That
// keeps characters such as U+2028, U+0085, vertical tab, form feed, NUL and
// a byte-order mark inside their line, where they belong, and avoids
// decoding the whole file as text.

const fs = require("node:fs");
const path = require("node:path");

// The grader mounts the input at /input and the output at /output. The
// kit's local process driver mounts nothing and passes the directories in
// these variables instead, so they take precedence when set.
const INPUT_DIR = process.env.MAKEFUN_INPUT_DIR || "/input";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const LF = 0x0a;
const OPEN_PAREN = 0x28; // (
const CLOSE_PAREN = 0x29; // )
const OPEN_BRACKET = 0x5b; // [
const CLOSE_BRACKET = 0x5d; // ]
const OPEN_BRACE = 0x7b; // {
const CLOSE_BRACE = 0x7d; // }

function main() {
  const inputName = fs
    .readdirSync(INPUT_DIR)
    .find((name) => name.endsWith(".in"));
  if (!inputName) throw new Error("no .in file in " + INPUT_DIR);
  const data = fs.readFileSync(path.join(INPUT_DIR, inputName));

  // Stack of the closers expected for the brackets currently open on this
  // line. Depth can reach 10,800, so it grows by doubling instead of being
  // a fixed array, and it is reused from line to line.
  let expected = new Uint8Array(256);
  let depth = 0;
  let lineBalanced = true;

  const verdicts = [];

  for (let i = 0; i < data.length; i++) {
    const byte = data[i];
    if (byte === LF) {
      // A line ends at LF and nowhere else. The trailing LF ends the last
      // line; nothing follows it, so no extra verdict is produced. An
      // empty last line ends with its own LF and gets its own verdict.
      verdicts.push(lineBalanced && depth === 0 ? "true" : "false");
      depth = 0;
      lineBalanced = true;
    } else if (!lineBalanced) {
      // This line is already unbalanced; only its LF still matters.
      continue;
    } else if (
      byte === OPEN_PAREN ||
      byte === OPEN_BRACKET ||
      byte === OPEN_BRACE
    ) {
      if (depth === expected.length) {
        const grown = new Uint8Array(expected.length * 2);
        grown.set(expected);
        expected = grown;
      }
      // ( is followed by ) in ASCII, but [ and { sit two values below
      // their closers: [ -> ], { -> }.
      expected[depth++] = byte === OPEN_PAREN ? CLOSE_PAREN : byte + 2;
    } else if (
      byte === CLOSE_PAREN ||
      byte === CLOSE_BRACKET ||
      byte === CLOSE_BRACE
    ) {
      if (depth === 0 || expected[--depth] !== byte) {
        lineBalanced = false;
        depth = 0;
      }
    }
    // Every other byte is ignored.
  }

  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  const outputName = inputName.slice(0, -".in".length) + ".out";
  const answer = verdicts.length === 0 ? "" : verdicts.join("\n") + "\n";
  fs.writeFileSync(path.join(OUTPUT_DIR, outputName), answer);
}

main();
