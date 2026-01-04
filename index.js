const http = require ("http");
const fs = require ("fs");
const url = require ("url")

const myServer = http.createServer((req , res) => {

    const log = `${Date.now()} : ${req.url} New Request Recieved\n`
    if (req.url === "/favicon.ico") return res.end ();
    const myUrl = url.parse(req.url , true);
    console.log (myUrl);
    fs.appendFile ("./logfile" , log , (err , result) => {
        switch (myUrl.pathname) {
            case "/":
                const username = myUrl.query.name
                res.end (`Hi ${username}\nWelcome to the HTTP Server`)
                break
            case "/about":
                res.end ("Hi this is Ali here")
                break
            case "/contact":
                res.end ("Contact at malimir911@gmail.com")
                break
            default:
                res.end ("404 Not Found")
                break
        }
    })
    // res.end ("Welcome to my server")
})

myServer.listen (8000 , ()=>{console.log ("Server is running at port 8000")})