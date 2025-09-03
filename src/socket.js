import {io} from "socket.io-client";
import {NODE_APP_URL} from "@/constants";

const socket = io(NODE_APP_URL, {
    autoConnect: false,
    auth: {
        userId: null,
        mode: "web"
    },
    withCredentials: true,
    transports: ["websocket"]
});


socket.on("connection", (data) => {
});

socket.onAny((event, ...args) => {
    console.log(event, args);
});

function disconnectSocket() {
    socket.on("disconnect", (reason, details) => {
        console.log(reason, details)
    });
    socket.close();
    console.log(socket.connected);
    console.log("Socket disconnected due to logout");
}

export default socket;
