const http = require('http');
const server = http.createServer(
    (req, res) => {
        console.log(`request recieved ${req.method} ${req.url}`);
        res.setHeader('content-Type','text/plain');

        if(req.url === '/'){
            res.statusCode = 200;
            res.end("Welcome to the home page!");
        }
        else if(req.url === '/pricin'){
            res.statusCode = 200;
            res.end("Wellcome to the pricin page!");
        }
        else{
            res.statusCode = 404;
            res.end("404: page not found");
        }

    }
);

const PORT = 3000;
server.listen((PORT), ()=> {
    console.log(`server is running at http://localhost:${PORT}`)
});