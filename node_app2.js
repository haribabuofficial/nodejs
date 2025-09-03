//5) Reading and Writing file Synchronously

const readline = require('readline');
const fs = require('fs');       // fs-> file system module


// syncronous
let textIn = fs.readFileSync('./files/input2.txt', 'utf-8');        //  Unicode Transformation Format – 8-bit
console.log(textIn)

let content = `Data read from input2.txt: ${textIn} \nDate created ${new Date()}`
fs.writeFileSync('/home/cybit/Downloads/hari/files/output2.txt', content);


// try with deleting output2.txt and run node_app2.js (output: it will create new file (output2.txt))