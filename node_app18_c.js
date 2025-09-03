// 21) Emitting & Handling Custom events

// 20) Understanding event-driven architecture

/*


       O B S E R V E R   P A T T E R N
                emits event                   calls event handler
Event Emitter  ------------->  Event Listener --------------------> Event Handler
(server)                        (on)                                   (callback function -->(  f() => {....})  )


Event Emitter -> emit event (eg: request hitting the server)
Event Listener -> react to event emitter by calling Event Handler
Event Handler --> callback function



const server = http.createServer();

server.listen(8000, '127.0.0.1', () => {
    console.log('lising to request')    
    })

server.on('request', (req, res) => {
    res.end('Hello from the sever!')});
*/



// Core Modules

const readline = require('readline');
const fs = require('fs');        // File System
const http = require('http');
const url = require('url');
const events = require('events');



// User Defined Modules / Custome Modules

const replaceHtml = require('/home/cybit/Downloads/hari/modules/replaceHtml16')

const user = require('/home/cybit/Downloads/hari/modules/user18')


// Third Paty Modules / Libraries





const html = fs.readFileSync('/home/cybit/Downloads/hari/template/index15.html', 'utf-8');

let products = JSON.parse(fs.readFileSync('/home/cybit/Downloads/hari/data/products9.json', 'utf-8'));

let productListHtml = fs.readFileSync("/home/cybit/Downloads/hari/template/product-list14_1.html", 'utf-8');

let productDetailHtml = fs.readFileSync("/home/cybit/Downloads/hari/template/product-details15.html", 'utf-8');




// STEP1: CREATE A SERVER

const server = http.createServer();


// Server inherits from EventEmitter

server.on('request', (request, response) => {
    let {query, pathname: path} = url.parse(request.url, true);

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
        if(!query.id){
            let productHtmlArray = products.map((prod) => {
                return replaceHtml(productListHtml, prod);
            })
            let productResponseHtml = html.replace('{{%CONTENT%}}', productHtmlArray.join(','));
            response.writeHead(200, {'Content-Type': 'text/html'});
            response.end(productResponseHtml)
        } else {
            let prod = products[query.id]
            let productDetailResponseHtml = replaceHtml(productDetailHtml, prod);
            response.end(html.replace('{{%CONTENT%}}', productDetailResponseHtml));
        }
        
        
        
        
    }else {
        response.writeHead(404, {
            'Content-Type': 'text/html',
            'my-header': 'Hello, world'
        });
        response.end(html.replace('{{%CONTENT%}}', 'Error 404: Page not found'));
    }
})



// STEP 2: START THE SERVER

server.listen(8000, '127.0.0.1', () => {
    console.log('Server has started');
})



let myEmitter = new user();


myEmitter.on('userCreate', (id, name) => {
    console.log(`a new user ${name} with ID ${id} is created `)
})

myEmitter.on('userCreate', (id, name) => {
    console.log(`a new user ${name} with ID ${id} is added to database!`)
})



myEmitter.emit('userCreate', 101, 'John');
