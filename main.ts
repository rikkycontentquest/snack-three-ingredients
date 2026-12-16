import { chmodSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = "Midnight Mug Cake: 1) Two spoonfuls of cocoa and one of sugar into a mug. 2) Stir in milk until it looks like wet sand. 3) Microwave 60 seconds, then eat it with the spoon you stirred it with, over the sink, at 2 A.M., with no witnesses.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const target = join(outDir, 'entry.txt');

const expected = LINE + '\n';

writeFileSync(target, expected, { mode: 0o644 });
chmodSync(target, 0o644);

const { readFileSync } = await import('node:fs');
const written = readFileSync(target, 'utf8');
if (written !== expected) {
  process.stderr.write(
    `self-check failed: ${target} does not match LINE + newline (expected ${expected.length} chars, got ${written.length})\n`,
  );
  process.exit(1);
}

process.stdout.write(LINE + '\n');
