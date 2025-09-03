console.log('hello from Node JS')
console.log('This is my first NODE JS app')

// input

const readline = require('readline');       // readline -> it is a module
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Please enter your name: ", (name) => {
    console.log('You enter: ' + name);
    rl.close();
})

rl.on('close', () => {                                      // .on(event)
    console.log('Interface closed');
    process.exit(0);
})