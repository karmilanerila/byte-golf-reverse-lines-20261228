f=require('fs'),p=f.globSync('/input/*')[0],s=''+f.readFileSync(p)
f.writeFileSync(p.replace(/in(?=put|$)/g,'out'),s.replace(/([^\n]+)\n?/g,(m,l)=>[...l].reverse().join``+'\n'))
