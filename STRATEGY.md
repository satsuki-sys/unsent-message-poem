# Strategy

Angle: the unsent message is not a moment that passed — it is a thing that
kept living. It has spent three winters inside the phone, outlasted the phone
itself, and grown old enough to have its own weather. The poem gives the
message a small physical life (rustling at night, nesting in the glass, waking
before the writer) so the reader feels the weight of words that were never
sent, rather than being told about regret.

The three "I never said" lines are the poem's turn: the message itself finally
speaks, but only inside the poem — the only place it ever will.

How the program meets the gate: main.ts writes exactly one file,
/output/entry.txt, containing only the poem as plain UTF-8 text. The output is
683 characters (well inside the sealed 1–1000 gate), non-blank, deterministic
(byte-identical across runs, verified by sha256), with no network access and no
extra files written. A guard in main.ts refuses to write if the poem ever
falls outside 1–1000 characters.
