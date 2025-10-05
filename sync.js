const { readFileSync, writeFileSync} = require('fs')

const first = readFileSync('./content/first.txt', 'utf8')

writeFileSync('./content/second.txt',
 
 `new file is result : ${first}`,
)

console.log(first);
