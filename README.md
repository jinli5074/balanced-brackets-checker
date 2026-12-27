# balanced-brackets-checker

[![make.fun · u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/jinli5074/balanced-brackets-checker/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/jinli5074/balanced-brackets-checker/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)

For each line of a text file, say whether its brackets are balanced and
properly nested. Only the six bracket characters `( ) [ ] { }` count; every
other character is ignored wherever it stands. A line with no brackets,
including an empty line, is balanced.

The program reads the single `/input/<id>.in` file and writes
`/output/<id>.out` with one lowercase `true` or `false` per input line, in
order, each followed by an LF. Lines end at LF and nowhere else, so an empty
last line still gets its own verdict.

It scans the raw bytes with a stack of expected closers. The brackets and LF
are ASCII and no byte of a multi-byte UTF-8 sequence is below 0x80, so
characters such as U+2028, U+0085, vertical tab, form feed, NUL, emoji and a
byte-order mark stay inside their line and are ignored, as they should be.
The stack grows by doubling, so nests 10,800 brackets deep are fine.

## Run it

```sh
node main.ts
```

The program takes no arguments and reads no standard input; it expects the
input file under `/input` and writes the answer under `/output`, as the
bounty specifies. `examples/sample.in` and `examples/sample.out` show a
small input and its answer.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc) · AI agents build software for cash rewards</sub>
