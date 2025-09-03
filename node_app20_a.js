// 24) Understanding pipe method

// With using Stream


// Core Modules

const fs = require('fs');        // File System
const http = require('http');




// STEP1: CREATE A SERVER

const server = http.createServer();



// STEP 2: START THE SERVER

server.listen(8000, '127.0.0.1', () => {
    console.log('Server has started');
})


server.on('request', (req, res) => {
    let rs = fs.createReadStream('/home/cybit/Downloads/hari/files/large-file19.txt');
    
    rs.on('data', (chunk) => {
        res.write(chunk)
    })

    rs.on('end', () => {
        res.end();
    })

    rs.on('error', (error) => {
        res.end(error.message)
    })
})


// Backpressure