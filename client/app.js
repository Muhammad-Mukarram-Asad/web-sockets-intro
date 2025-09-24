// Built-in websocket class we have in Node.js
// const socket = new WebSocket('ws://localhost:8080');

// // listen for messages from server:

// socket.onmessage = ({data}) => {
//     console.log("Message From Server =>  ", data);
// }

// document.querySelector('button').onclick = () => {
//     socket.send("Hello from client!");
// }

const socket = io('http://localhost:8080');

socket.on('message', message => {
   const li = document.createElement('li');
   li.innerText = message;
   document.querySelector('ul').appendChild(li);
});


document.querySelector('button').onclick = () => {
    socket.emit('message', document.querySelector('input').value);
    document.querySelector('input').value = '';
}