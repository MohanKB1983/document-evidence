# Document evidence

**Can we trust this order note?** A reviewer needs to catch conflicting quantities before an order enters the system.

[Open the interactive demo](https://mohankb1983.github.io/document-evidence/) · [Mohan Kumar Boregowda’s portfolio](https://mohankb1983.github.io/)

## Try it

1. Open **Clean order**. Each of the four values points back to a line in the note.
2. Choose **Conflicting quantities**. The parser retains both lines and withholds the record.
3. Delete the incorrect quantity line. Watch the record become ready for review.

## Design

The parser reads plain text with four labeled fields. It keeps every match and emits a record only when all four labels occur exactly once with valid values. Other lines are ignored.

The decision logic is isolated in [`evidence.mjs`](./evidence.mjs). The browser and [tests](./test.mjs) call the same functions.

## Run locally

From the project folder, run the tests with Node.js 22 and serve the demo with Python 3.

```sh
node --test test.mjs
python -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://127.0.0.1:8000/). No package installation, credentials or external API are needed.

## Scope

This is an independent portfolio demonstration using fictional Northstar data. The grammar is intentionally narrow. It cannot read scans, interpret free text, or verify the source. A matched record still needs business review.

The page processes examples in memory. It has no analytics, persistent storage or submission endpoint. Use fictional inputs only.
