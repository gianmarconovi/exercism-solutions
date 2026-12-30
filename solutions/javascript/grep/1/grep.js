#!/usr/bin/env node

// The above line is a shebang. On Unix-like operating systems, or environments,
// this will allow the script to be run by node, and thus turn this JavaScript
// file into an executable. In other words, to execute this file, you may run
// the following from your terminal:
//
// ./grep.js args
//
// If you don't have a Unix-like operating system or environment, for example
// Windows without WSL, you can use the following inside a window terminal,
// such as cmd.exe:
//
// node grep.js args
//
// Read more about shebangs here: https://en.wikipedia.org/wiki/Shebang_(Unix)

const fs = require('fs');
const path = require('path');

/**
 * Reads the given file and returns lines.
 *
 * This function works regardless of POSIX (LF) or windows (CRLF) encoding.
 *
 * @param {string} file path to file
 * @returns {string[]} the lines
 */

function readLines(file) {
  const data = fs.readFileSync(path.resolve(file), { encoding: 'utf-8' });
  return data.split(/\r?\n/);
}

const args = process.argv.slice(2);
const flags = new Set();

while (args.length > 0 && /^-[nlivx]+$/.test(args[0])) {
  args.shift().slice(1).split('').forEach((flag) => flags.add(flag));
}

const normalize = (s) => (flags.has('i') ? s.toLowerCase() : s);
const pattern = normalize(args.shift());

for (let f = 0; f < args.length; f++) {
  const file = args[f];
  const lines = readLines(file);
  if (lines[lines.length - 1] === '') lines.pop();

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const text = normalize(line);
    const found = flags.has('x') ? text === pattern : text.includes(pattern);

    if (found === flags.has('v')) continue;

    if (flags.has('l')) {
      console.log(file);
      break;
    }

    const prefix =
      (args.length > 1 ? `${file}:` : '') + (flags.has('n') ? `${i + 1}:` : '');
    console.log(prefix + line);
  }
}

//
// This is only a SKELETON file for the 'Grep' exercise. It's been provided as a
// convenience to get you started writing code faster.
//
// This file should *not* export a function. Use ARGS to determine what to grep
// and use console.log(output) to write to the standard output.
