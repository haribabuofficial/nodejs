//7) Reading & writin files asynchronously

const readline = require('readline');
const fs = require('fs');

// asyncronous code

fs.readFile('/home/cybit/Downloads/hari/files/start3.txt', 'utf-8', (error1, data1) => {
    console.log(data1)
    fs.readFile(`./files/${data1}.txt`, 'utf-8', (error2, data2) => {
        console.log(data2)
        console.log(error2)
        fs.readFile('./files/append3.txt', 'utf-8', (error3, data3) => {
            console.log(data3)
            fs.writeFile('./files/output3.txt', `${data2}\n\n${data3}\n\nDatacreated ${new Date()}`, () => {
                console.log('File written successfully');
            });
        })
    })
})


console.log('Reading file....')


//callback hell