import * as http from 'http';
const fs = require('fs');
const path = require('path');

const PORT = 3000;

//Product Interface

interface Product{
    id:number,
    name: string,
    price: number
}

let items: Product[]= [
    { id: 1, name: "Product No1", price: 100 },
    { id: 2, name: "Product No2", price: 200 },
    { id: 3, name: "Product No3", price: 300 }
]


//Generic Response Handling Structure
interface GenericResponse{
    code: number,
    response: string
    new(code: number, response: string): GenericResponse;

}
const genericResponse: GenericResponse = function (this: GenericResponse, code: number, response: string) {
    this.code = code;
    this.response = response;
} as any;


interface CustomRequest extends http.IncomingMessage {
    body?: any;
}

const server = http.createServer((req, res) => {
    const { method, url } = req;
    
    if(url?.endsWith(".html")||url?.endsWith(".js")||url?.endsWith(".css")){
        let filePath = '.' + req.url;

    
        const extname = path.extname(filePath);
        let contentType = 'text/html';
    
        switch (extname) {
            case '.html':
                contentType = 'text/html';
                break;
            case '.css':
                contentType = 'text/css';
                break;
            case '.js':
                contentType = 'text/javascript';
                break;
        }
    
        fs.readFile(filePath, (err:any, content:any) => {
            if (err) {
                if (err.code === 'ENOENT') {
                    // File not found, serve 404 page
                    fs.readFile('./404.html', (err:any, notFoundContent:any) => {
                        res.writeHead(404, { 'Content-Type': 'text/html' });
                        res.end(notFoundContent, 'utf-8');
                    });
                } else {
                    res.writeHead(500);
                    res.end('Server Error: ' + err.code);200
                }
            } else {
                res.writeHead(200, { 'Content-Type': contentType });
                res.end(content, 'utf-8');
            }
        });
    }
    else{
        if (method === 'GET' && (url === '/items')) {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(items));
        }
        else if (method === 'GET' && (url?.startsWith('/items'))) {
            const itemId = parseInt(url.split('/')[2]);
            let item: Product| undefined = items.find(p => p.id===itemId);
            if(item){
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(item));
            }else{
                res.writeHead(404, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(new genericResponse(404, 'No such Product Exist')));
            }
        }
        else if (method === 'DELETE' && (url?.startsWith('/items'))) {
            const itemId = parseInt(url.split('/')[2]);
            let index: number = items.findIndex(item => item.id === itemId);
            if(index!=-1){
                const removedItem = items.splice(index, 1)[0];
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(new genericResponse(200, `Item  ${JSON.stringify(removedItem)} has been deleted`)));
            }else{
                res.writeHead(404, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(new genericResponse(404, 'No such Product Exist')));
            }
        }
        else if (method === 'POST' && (url === '/items')) {
            let body = '';
            req.on('data', chunk => {
                body += chunk;
            });
            req.on('end', () => {
                const newProduct:Product = JSON.parse(body);
                items.push(newProduct);
                res.writeHead(201, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(new genericResponse(200, `Item  ${JSON.stringify(newProduct)} has been added`)));

            });
        }
        else if (method === 'PUT' && (url?.startsWith('/items'))) {
            const itemId = parseInt(url.split('/')[2]);
            
            const index = items.findIndex(product => product.id === itemId);
            if(index===-1){
                res.writeHead(404, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(new genericResponse(404, 'No such Product Exist')));
                return;

            }
            let body = '';
            


            req.on('data', chunk => {
                body += chunk;
            });
            req.on('end', () => {
                const updatedProduct:Product = JSON.parse(body);
                items[index] = { ...items[index], ...updatedProduct };
                res.writeHead(201, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(new genericResponse(200, `Item  ${JSON.stringify(updatedProduct)} has been added`)));

            });
        }
        else{
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(new genericResponse(404, 'Not Found: This URL does not exist on the server.')));
        }
    }

});

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});