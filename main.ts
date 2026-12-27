var fs = require('fs'), file = fs.readdirSync('/input')[0], text = fs.readFileSync('/input/' + file, 'utf8');
var result = text.replace(/[^\n]+/g, line => [...line].reverse().join(''));
if (text && !text.endsWith('\n')) result += '\n';
fs.writeFileSync('/output/' + file.replace('.in', '.out'), result);
