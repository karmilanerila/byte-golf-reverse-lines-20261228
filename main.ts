const fs = require('fs');
const file = fs.readdirSync('/input')[0];
const text = fs.readFileSync('/input/' + file, 'utf8');
const lines = text.split('\n');
const result = lines.map(line => [...line].reverse().join('')).join('\n');
const output = text && !text.endsWith('\n') ? result + '\n' : result;
fs.writeFileSync('/output/' + file.replace('.in', '.out'), output);
