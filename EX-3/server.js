// server.js
const http = require('http');
const fs = require('fs');
const server = http.createServer((req, res) => {
    const url = req.url;
    const method = req.method;

    console.log(`Received ${method} request for ${url}`);

    if (url === '/' && method === 'GET') {
        res.writeHead(200, {'context-type': 'text/html'});
        return res.end(`
            <h1 > Welcome to the Home Page</h1>  
            <a href="/contact"> Go to Contact</a> 
        `);
    }

    if (url === '/contact' && method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(`
          <form method="POST" action="/contact">
            <input type="text" name="name" placeholder="Your name" />
            <button type="submit">Submit</button>
          </form>
        `);
        return;
    }

    if (url === '/contact' && method === 'POST') {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
            // console.log(body)
        });
    
        req.on('end', () => {
            const name = new URLSearchParams(body).get('name');
            console.log(name);
            if(!name.trim()){
                // res.statusCode = 400 for error
                res.writeHead(400, {'Content-type' : 'text/html'})
                return res.end(`
                <html>
                    <head><title>Home</title></head>
                        <body>
                            <h1>404</h1>
                            <p>please go back to type in again!</p>
                            <a href ="/contact">Go Back </a>
                        </body>
                    </html>
                    `)
                }
            // Save name to text file   
            fs.appendFileSync("submissions.txt", JSON.stringify({name: name}) + "\n")
            // res.statusCode = 200 for successful code
            res.writeHead(200, {'Content-type' : 'text/html'})
            return res.end(`
                <html>
                    <head><title>Home</title></head>
                    <body>
                        <h1>Data Save Successfully!</h1>
                        <p>thank you for trusting our service</p>
                        <a href ="/">Go Back </a>
                        
                    </body>
                </html>
            `)
        });

        return ;
    }

    else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        return res.end('404 Not Found');
    }
});

server.listen(3000, () => {
    console.log('Server is running at http://localhost:3000');
});
