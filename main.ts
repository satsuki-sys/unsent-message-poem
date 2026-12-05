// A Poem for the Last Message You Never Sent
// Writes ONE original poem to /output/entry.txt.
// No network, no extra files, deterministic output.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const POEM = `It has lived in my phone for three winters now —
the message I never sent.
It knows the dark better than I do.

It has outlasted the phone itself.
New screen, new case, same old sentence,
still waiting under my thumb like a held breath.

Some nights it rustles. I feel it shift
when the room goes quiet, a small animal
nesting in the glass, patient as dust.

I never said: come back.
I never said: forgive me.
I never said your name the way I meant to,
soft, like a door left open.

Now it is older than the feeling was.
It has grown its own weather.
And still, each morning, it wakes before I do
and watches the light come up
through the only window it has ever known —
my silence.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

// Gate guard: the sealed scorer requires 1–1000 characters of non-blank UTF-8 text.
const chars = [...POEM].length;
if (chars < 1 || chars > 1000 || POEM.trim().length === 0) {
  throw new Error(`Poem fails gate: ${chars} characters`);
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, POEM, "utf8");
console.log(`Wrote ${chars} characters to ${outPath}`);
