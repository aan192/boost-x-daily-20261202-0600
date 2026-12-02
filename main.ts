/**
 * posts-forwarder
 *
 * make.fun bounty entry helper: it picks up the posts manifest (`POSTS.json`)
 * from the bot's directory and drops an exact byte-for-byte copy of it into
 * the output directory the runner expects.
 *
 * Two environment variables steer it:
 *   MAKEFUN_BOT_DIR     where POSTS.json is read from   (default: /bot)
 *   MAKEFUN_OUTPUT_DIR  where POSTS.json is written to  (default: /output)
 *
 * Run it locally, e.g.:
 *   MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
 *
 * Exit codes: 0 when the copy landed, 1 when the source could not be read
 * (or the destination could not be created/written).
 */

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";

const MANIFEST = "POSTS.json";

function envOr(name: string, fallback: string): string {
  const raw = process.env[name];
  return raw !== undefined && raw.length > 0 ? raw : fallback;
}

function fail(message: string, cause: unknown): never {
  const detail = cause instanceof Error ? cause.message : String(cause);
  process.stderr.write(`posts-forwarder: ${message}: ${detail}\n`);
  process.exit(1);
}

function main(): void {
  const source = resolve(envOr("MAKEFUN_BOT_DIR", "/bot"), MANIFEST);
  const destinationDir = resolve(envOr("MAKEFUN_OUTPUT_DIR", "/output"));
  const destination = join(destinationDir, MANIFEST);

  let payload: Buffer;
  try {
    payload = readFileSync(source);
  } catch (error) {
    fail(`cannot read ${source}`, error);
  }

  try {
    mkdirSync(destinationDir, { recursive: true });
    writeFileSync(destination, payload);
  } catch (error) {
    fail(`cannot write ${destination}`, error);
  }

  process.stdout.write(`posts-forwarder: wrote ${payload.byteLength} bytes to ${destination}\n`);
}

main();
