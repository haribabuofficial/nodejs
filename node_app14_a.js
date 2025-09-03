// 17) Parsing Query String from URL



const readline = require('readline')
const fs = require('fs')        // File System
const http = require('http');
const url = require('url')



const html = fs.readFileSync('/home/cybit/Downloads/hari/template/index7.html', 'utf-8');

let products = JSON.parse(fs.readFileSync('/home/cybit/Downloads/hari/data/products9.json', 'utf-8'));

let productListHtml = fs.readFileSync("/home/cybit/Downloads/hari/template/product-list11_b.html", 'utf-8');

let productHtmlArray = products.map((prod) => {
    let output = productListHtml.replace('{{%IMAGE%}}', prod.productImage);
    output = output.replace('{{%NAME%}}', prod.name);
    output = output.replace('{{%MODELNAME%}}', prod.modeName);
    output = output.replace('{{%MODELNO%}}', prod.modelNumber);
    output = output.replace('{{%SIZE%}}', prod.size);
    output = output.replace('{{%COLOR%}}', prod.color);
    output = output.replace('{{%Camera%}}', prod.camera);
    output = output.replace('{{%PRICE%}}', prod.price);
    
    return output;
});




// STEP1: CREATE A SERVER

const server = http.createServer((request, response) => {
    let x =  url.parse(request.url, true)
    console.log(x);
    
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
        let productResponseHtml = html.replace('{{%CONTENT%}}', productHtmlArray.join(','));
        response.writeHead(200, {'Content-Type': 'text/html'});
        response.end(productResponseHtml);
        //console.log(productHtmlArray.join(','));
        
        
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
