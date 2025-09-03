// 8) Creatin a simple web server

const readline = require('readline')
const fs = require('fs')        // fs -> file system
const http = require('http');   // http -> web server


// STEP1: CREATE A SERVER

const server = http.createServer((request, response) => {
    response.end('Hello from the server!');
    console.log('A new request received');
    //console.log(request);
    //console.log(response);
})

// STEP 2: START THE SERVER

server.listen(8000, '127.0.0.1', () => {
    console.log('Server has started');
})


