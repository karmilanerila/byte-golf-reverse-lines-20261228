f=require('fs'),d=f.readdirSync('/input')[0],s=''+f.readFileSync('/input/'+d)
f.writeFileSync('/output/'+d.replace('.in','.out'),(s&&s.replace(/\n?$/,'\n')).replace(/[^\n]+/g,l=>[...l].reverse().join('')))
