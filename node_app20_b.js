// 24) Understanding pipe method

// to avoid backpressure we use pip method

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
    rs.pipe(res);
    //readableSource.pipe(writableDestination)
})


// Backpressure