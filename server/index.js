// const Websocket = require('ws');
// const server = new Websocket.Server({ port: 8080 });

// // First we have to make connection with the client:

// server.on("connection", socket => {
//     socket.send("Hello from server!");

//     // listen to messages from the client
//     socket.on("message", message => {
//         socket.send(`Roger that! You said: ${message}`);
//     });
// })

const http = require('http').createServer();
const io = require('socket.io')(http, {
    cors: {origin : "*"}
});

io.on('connection', socket => {
    console.log("A user connected");

    socket.on('message', message => {
        console.log("message => ", message);
        io.emit('message', `{user: ${socket.id.slice(0, 5)}, message: ${message}}`); // for broadcasting messages to all connected users
    });
})

http.listen(8080, () => console.log("Server is running on port 8080"));
