f=require('fs'),d=f.readdirSync('/input'),s=''+f.readFileSync('/input/'+d)
s=s&&s.replace(/\n?$/,'\n')
f.writeFileSync(('/output/'+d).replace('.in','.out'),s.replace(/[^\n]+/g,l=>[...l].reverse().join``))
