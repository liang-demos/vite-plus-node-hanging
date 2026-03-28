import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const homeDir = path.join(__dirname, 'not-existing-dir');
const nodePath = path.join(os.homedir(), '.vite-plus', 'bin', 'node');

const command = `HOME=${homeDir} VITE_PLUS_TOOL_RECURSION=1 ${nodePath} -e 'console.log("hello")'`;

console.log(command);
