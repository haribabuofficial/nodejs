// 19) Creating a Custom Module

// Module is another script file (.js file) from where we export some values. The exported values can be use in other script files (.js files)



// Core Modules

const readline = require('readline');
const fs = require('fs');        // File System
const http = require('http');
const url = require('url');



// User Defined Modules / Custome Modules

const replaceHtml = require('/home/cybit/Downloads/hari/modules/replaceHtml16')



// Third Paty Modules / Libraries





const html = fs.readFileSync('/home/cybit/Downloads/hari/template/index15.html', 'utf-8');

let products = JSON.parse(fs.readFileSync('/home/cybit/Downloads/hari/data/products9.json', 'utf-8'));

let productListHtml = fs.readFileSync("/home/cybit/Downloads/hari/template/product-list14_1.html", 'utf-8');

let productDetailHtml = fs.readFileSync("/home/cybit/Downloads/hari/template/product-details15.html", 'utf-8');


// STEP1: CREATE A SERVER

const server = http.createServer((request, response) => {
    let {query, pathname: path} = url.parse(request.url, true);
    //console.log(x);
    //let path = request.url;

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
    //response.end(path);
});

// STEP 2: START THE SERVER

server.listen(8000, '127.0.0.1', () => {
    console.log('Server has started');
})
