import express from "express";
import { WebSocketServer } from "ws";

const app = express();
const PORT = 3030;

const server = app.listen(PORT, () => {
    console.log("Server started at:", PORT);
});

const wss = new WebSocketServer({ server });

let count = 0;
wss.on("connection", (ws) => {
    console.log(`New WebSocket client ${++count} connected`);

    ws.send("Hello!! from the server");

    ws.on("message", (message) => {
        wss.clients.forEach((client) => {
            client.send(`Received: ${message}`);
        })
    });

    ws.on("close", () => {
        console.log("Client disconnected");
    });

    
});

app.get("/", (req, res) => {
    res.send({ status: "ok", message: "Server is running 🚀" });
});
