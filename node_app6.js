// 11) What is Routing

// Routing defines the way in which the client request are handled by the application endpoints.

/* 
    Different URL Patterns
        * File based URL        -> index.html
        * Resource based URL (Request Handler)    -> Home 
        
    We can make out application to respond to different URLs with different responses using Routing.

    Routing basically means implementing different actions for different URLs.

    These actions can be implemented in different ways, for example, by creating a function
        
          * Route Parameter     -> Product/101              -> resource/parameter
                                -> Books/Programming/js     -> resource/parameter/parameter
          * Query String        -> Books?author=john&id=101 -> key = value & key = value
                                         

*/


// 12) Creating Routers in Node JS

// text response


const readline = require('readline')
const fs = require('fs')        // File System
const http = require('http');


//const html = fs.readFileSync('/home/cybit/Downloads/hari/template/index5.html', 'utf-8')

// STEP1: CREATE A SERVER

const server = http.createServer((request, response) => {
    let path = request.url;

    if (path === '/' || path.toLocaleLowerCase() === '/home'){
        response.end('You are in home page');
    } else if (path.toLocaleLowerCase() == '/about'){
        response.end('You are in about page');
    } else if (path.toLocaleLowerCase() === '/contact'){
        response.end('You are in contact page');
    } else {
        response.end('Error 404: Page not found');
    }
    //response.end(path);
});

// STEP 2: START THE SERVER

server.listen(8000, '127.0.0.1', () => {
    console.log('Server has started');
})



