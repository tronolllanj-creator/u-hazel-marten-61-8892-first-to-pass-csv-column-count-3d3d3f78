const fs = require('fs');

function main(){
  const entries = fs.readdirSync('/input');
  const name = entries[0];
  const buf = fs.readFileSync('/input/' + name);
  const answers = [];

  function scan(){
    let inQ = false;
    let commas = 0;
    let i = 0;
    const n = buf.length;
    while(i<n){
      const b = buf[i];
      if(b===10){
        answers.push(String(commas+1));
        commas=0;
        inQ=false;
      } else if(b===String.fromCharCode(34).charCodeAt(0)){
        if(inQ && i+1<n && buf[i+1]===34){
          i++;
        } else {
          inQ=!inQ;
        }
      } else if(b===44 && !inQ){
        commas++;
      }
      i++;
    }
    if(n>0 && buf[n-1]!==10){
      answers.push(String(commas+1));
    }
  }

  scan();

  const out = answers.length ? answers.join('\n')+'\n' : '';
  const outFile = name.slice(0,-2) + 'out';
  fs.writeFileSync('/output/' + outFile, out);
}

main();
