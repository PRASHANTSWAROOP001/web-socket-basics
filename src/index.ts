import {WebSocketServer, WebSocket} from "ws"

import http from "http"

const server = http.createServer((request,response)=>{
    response.writeHead(200, {"content-type":"text/plain"})
    response.end("websocket server is running")

})

// Create an HTTP server to handle basic HTTP requests and serve as an upgrade target for WebSocket connections

// Variable to keep track of the number of connected clients
let clientNumber:number = 0

const wss = new WebSocketServer({server})

// a simple brodcast message to all connections.
wss.on("connection", function connection(socket:WebSocket){
    clientNumber = clientNumber +1
    console.log("new client connected", clientNumber);

    
    socket.on("error", (error)=>{
        console.log("error message", error)
    })


    socket.on("message", (data, isBinary)=>{
        wss.clients.forEach((client)=>{
            if(client.readyState === WebSocket.OPEN){
                client.send(data, {binary: isBinary})
            }
        })
    })

    socket.send("hello world from websockets !")
})


server.listen((3000), ()=>{
    console.log("server is running on port 3000");
})