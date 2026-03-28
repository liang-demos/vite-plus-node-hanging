import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const homeDir = path.join(__dirname, 'not-existing-dir');
const nodePath = path.join(os.homedir(), '.vite-plus', 'bin', 'node');

const command = `HOME=${homeDir} VITE_PLUS_TOOL_RECURSION=1 ${nodePath} -e 'console.log("hello")'`;

console.log("Run the reproduction command:")
console.log(`for i in {1..15}; do`)
console.log(`  ${command} &`)
console.log(`done`)

console.log()
console.log()
console.log("Kill the process to stop the hanging:")
console.log(`pkill -f "ghm.*cli\\.mjs" 2>/dev/null; pkill -f "\\(vp\\)" 2>/dev/null; echo "Killed hanging processes"`)
