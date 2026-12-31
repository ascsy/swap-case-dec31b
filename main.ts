import fs from"fs";
const f=fs.globSync("/input/*")[0];fs.writeFileSync(f.replace("input","output").replace(".in",".out"),fs.readFileSync(f).map(b=>((b|32)-97)>>>0<26?b^32:b));
