import { ref } from "vue";

export function useWebSocket(){
    const ws = ref<WebSocket|null>(null);
    const messages = ref<any[]>([]);
    const token = localStorage.getItem("token");

    const connect = ()=>{
        if(!token) throw new Error("No token");
        if(ws.value) ws.value.close();
        ws.value = new WebSocket(`ws://localhost:8080/ws/chat?token=${token}`);

        ws.value.onopen = ()=>console.log("WebSocket connected");
        ws.value.onmessage = (e)=>messages.value.push(JSON.parse(e.data));
        ws.value.onclose = ()=>setTimeout(connect,3000);
    }

    const send = (msg:any)=>ws.value?.send(JSON.stringify(msg));

    return {connect, send, messages};
}