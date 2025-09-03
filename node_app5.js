// 9) An overview of how the web works

/*

        DNS (matches web address to the server ip address)
         ↑↓
         ↑↓
                --> Request (http request)-->                 
Client  <--               TCP/IP                      -->  Server  -> has IP Address
(browser)         <-- Response <<--                         node 8000, javaapp 400, .net 3600
                 Client server architecture


# DNS - Domain Name Server       
# TCP - Transmission controll protocall
# IP - Internet Protocall
# HTTP - Hyper Text Transfer Protocall
# HTTPS - Hyper Text Transfer Protocall Secure -> encrypts with SSL/TLS certificates
*/


// 10) How request and response work

// 10) & 11)

const readline = require('readline')
const fs = require('fs')        // File System
const http = require('http');


const html = fs.readFileSync('/home/cybit/Downloads/hari/template/index5.html', 'utf-8')

// STEP1: CREATE A SERVER

const server = http.createServer((request, response) => {
    //response.end('<h1>Hello from the server!<h1>');
    response.end(html);
    console.log('A new request received');
    //console.log(request);
    //console.log(response);
})

// STEP 2: START THE SERVER

server.listen(8000, '127.0.0.1', () => {
    console.log('Server has started');
})




