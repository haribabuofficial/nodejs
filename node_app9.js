// 15) Working with JSON data       -> for webAPI

// html data -> for web

const readline = require('readline')
const fs = require('fs')        // File System
const http = require('http');


const html = fs.readFileSync('/home/cybit/Downloads/hari/template/index7.html', 'utf-8')

// STEP1: CREATE A SERVER

const server = http.createServer((request, response) => {
    let path = request.url;

    if (path === '/' || path.toLocaleLowerCase() === '/home'){
        response.writeHead(200, {
            'Content-Type': 'text/html',
            'my-header': 'Hello, world'
        });
        response.end(html.replace('{{%CONTENT%}}', 'You are in Home page'));
    } else if (path.toLocaleLowerCase() === '/about'){
        response.writeHead(200, {
            'Content-Type': 'text/html',
            'my-header': 'Hello, world'
        });
        response.end(html.replace('{{%CONTENT%}}', 'You are in About page'));
    } else if (path.toLocaleLowerCase() === '/contact'){
        response.writeHead(200, {
            'Content-Type': 'text/html',
            'my-header': 'Hello, world'
        });
        response.end(html.replace('{{%CONTENT%}}', 'You are in Contact page'));
    } else if (path.toLocaleLowerCase() === '/products'){
        response.writeHead(200, {'Content-Type': 'application/json'});
        fs.readFile('/home/cybit/Downloads/hari/data/products9.json', 'utf-8', (error, data) => {
            response.end(data);
        });
    }else {
        response.writeHead(404, {
            'Content-Type': 'text/html',
            'my-header': 'Hello, world'
        });
        response.end(html.replace('{{%CONTENT%}}', 'Error 404: Page not found'));
    }
    //response.end(path);
});

// STEP 2: START THE SERVER

server.listen(8000, '127.0.0.1', () => {
    console.log('Server has started');
})
