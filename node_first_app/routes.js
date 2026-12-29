    const fs = require('fs');

    const requestHandler = (req,res) => {
        
        if (req.url === '/') {

        res.setHeader('Content-Type', 'text/html');

        res.write('<html>');
        res.write('<head><title>My First Page</title></head>');
        res.write('<body>');
        res.write('<form action="/message" method="POST">');
        res.write('<input type="text" name="message">');
        res.write('<button type="submit">Send</button>');
        res.write('</form>');
        res.write('</body>');
        res.write('</html>');

        return res.end();
    }

    // POST request - Handle form submission
    if (req.url === '/message' && req.method === 'POST') {

        const body = [];

        req.on('data', (chunk) => {
            console.log(chunk);
            body.push(chunk);
        });

        req.on('end', () => {

            const parseBody = Buffer.concat(body).toString();

            console.log(parseBody);

            
            fs.writeFileSync('app.txt', parseBody);

        
            res.statusCode = 302;
            res.setHeader('Location', '/');

            return res.end();
        });

        return;
    }

    
    res.statusCode = 404;
    res.setHeader('Content-Type', 'text/html');

    res.write('<html>');
    res.write('<body><h1>Page Not Found</h1></body>');
    res.write('</html>');

    return res.end();

    }
    

module.exports = requestHandler;