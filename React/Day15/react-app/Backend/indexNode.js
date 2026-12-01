import http from "http";
const student = [{
    name:"Rehan Lamichhane",
    id:23120185,
    address:"Kathmandu, Nepal"
},
{
    name:"Abjimad",
    id:23445,
    address:"KAvre,Nepal"
}]
const server = http.createServer((req, res) => {

    if (req.url === "/" && req.method === "GET") {
        res.writeHead(200, { "Content-Type": "text/plain",
            'authorization': 'Bearer cdsd'
         });
        res.end("Hello, From Backend system");
    }else if(req.url === "/student" && req.method === "GET"){
        res.writeHead(200,{ "Content-Type": "application/json" });
        res.end(JSON.stringify(student));
    }
});

server.listen(3000, () => {
    console.log("Server is running on localhost:3000");
});