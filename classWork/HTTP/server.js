const http =require("http");


const server = http.createServer((req, res) => {  // Extract useful information from the request
  const method = req.method;
  const url = req.url;
  console.log(url,method);

    res.end("Hello World");

});


server.listen(3000,() => {console.log("Server is running on http://localhost:3000");
});