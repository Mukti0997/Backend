const http = require("http");
const fs = require("fs");
const server= http.createServer((req,res)=>{
    console.log(req.url,req.headers,req.method);
    if(req.url==="/"){
    res.setHeader("Content-Type","text/html");
    res.write('<html>');
    res.write('<head><title>My First Server</title></head>');
    res.write('<body><h1>Welcome to My First Server</h1></body>');
    res.write('<form action="/submit" method="POST">');
    res.write('<input type="text" name="username" placeholder="Enter your name"><button type="submit">Submit</button></form>');
    res.write('</html>');
    res.end();}
    else if(req.url.toLowerCase()   ==="/submit" && req.method==="POST"){
        fs.writeFileSync('user.txt','Mukti');
        res.statusCode=302;
    res.setHeader('Location','/');
return res.end();}
    res.setHeader('Content-Type','text/html');
    res.write('<html>');
    res.write('<head><title>Submission Successful</title></head>');
    res.write('<body><h1>Thank you for your submission!</h1></body>');
    res.write('</html>');
    res.end();
    

});
const PORT=3001;
server.listen(PORT, ()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
});