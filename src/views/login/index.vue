<template>
  <div class="chat-container">
    <!-- 消息列表 -->
    <div class="chat-messages" ref="chatMessages">
      <div
        v-for="(msg, index) in messages"
        :key="index"
        :class="['chat-message', msg.type]"
      >
        <div class="message-content">{{ msg.content }}</div>
      </div>
    </div>

    <!-- 输入框和发送按钮 -->
    <div class="chat-input">
      <el-input
        v-model="inputMessage"
        placeholder="请输入消息"
        @keyup.enter="sendMessage"
        clearable
      />
      <el-button type="primary" @click="sendMessage">发送</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref, nextTick, onMounted } from 'vue'
  import { getWebSocketConnect } from '../../api/websocket'

  interface Message {
    content: string
    type: 'sent' | 'received'
  }

  const messages = ref<Message[]>([])
  const inputMessage = ref('')
  const chatMessages = ref<HTMLDivElement | null>(null)

  class WebSocketClient {
    url: string | URL
    protocols: string[]
    ws: any
    reconnectInterval: number
    listeners: any
    constructor(url: string | URL, protocols = []) {
      // ws://localhost:8080/ws
      this.url = url // WebSocket 地址
      this.protocols = protocols // 可选协议
      this.ws = null // WebSocket 实例
      this.reconnectInterval = 3000 // 自动重连间隔
      this.listeners = {} // 事件回调
    }

    // 连接 WebSocket
    connect() {
      if (this.ws) {
        this.ws.close()
      }

      this.ws = new WebSocket(this.url, this.protocols)

      this.ws.onopen = () => {
        console.log('WebSocket connected')
        if (this.listeners.open) this.listeners.open()
      }

      this.ws.onmessage = (event: any) => {
        console.log('Received:', event.data)
        if (this.listeners.message) this.listeners.message(event.data)
      }

      this.ws.onclose = (event: any) => {
        console.log('WebSocket closed, reconnecting...')
        if (this.listeners.close) this.listeners.close(event)
        setTimeout(() => this.connect(), this.reconnectInterval)
      }

      this.ws.onerror = (error: any) => {
        console.log('WebSocket error:', error)
        if (this.listeners.error) this.listeners.error(error)
      }
    }

    // 发送消息
    send(data: any) {
      if (this.ws && this.ws.readyState === WebSocket.OPEN) {
        this.ws.send(data)
      } else {
        console.warn('WebSocket is not connected. Message not sent:', data)
      }
    }

    // 注册事件回调
    on(event: any, callback: Function) {
      this.listeners[event] = callback
    }

    // 关闭 WebSocket
    close() {
      if (this.ws) {
        this.ws.close()
      }
    }
  }

  // 使用示例
  const wsClient = new WebSocketClient('ws://localhost:8080/ws')

  // 注册事件
  wsClient.on('open', () => console.log('连接成功'))
  wsClient.on('message', (msg: any) => console.log('收到消息:', msg))
  wsClient.on('close', () => console.log('连接关闭'))
  wsClient.on('error', (err: any) => console.error('连接错误:', err))

  // 连接 WebSocket
  wsClient.connect()

  // 发送消息
  function sendMessage() {
    const content = inputMessage.value.trim()
    if (!content) return

    // 添加到消息列表
    messages.value.push({
      content,
      type: 'sent',
    })

    wsClient.send(content)
    inputMessage.value = ''

    // 模拟收到回复
    setTimeout(() => {
      messages.value.push({
        content: '这是自动回复: ' + content,
        type: 'received',
      })

      // 滚动到底部
      nextTick(() => {
        if (chatMessages.value) {
          chatMessages.value.scrollTop = chatMessages.value.scrollHeight
        }
      })
    }, 500)

    // 滚动到底部
    nextTick(() => {
      if (chatMessages.value) {
        chatMessages.value.scrollTop = chatMessages.value.scrollHeight
      }
    })
  }
</script>

<style scoped>
  .chat-container {
    width: 400px;
    height: 600px;
    border: 1px solid #dcdfe6;
    display: flex;
    flex-direction: column;
  }

  .chat-messages {
    flex: 1;
    padding: 10px;
    overflow-y: auto;
    background-color: #f5f7fa;
  }

  .chat-message {
    margin-bottom: 10px;
    display: flex;
  }

  .chat-message.sent {
    justify-content: flex-end;
  }

  .chat-message.received {
    justify-content: flex-start;
  }

  .message-content {
    max-width: 70%;
    padding: 8px 12px;
    border-radius: 10px;
    background-color: #409eff;
    color: white;
  }

  .chat-message.received .message-content {
    background-color: #e5e5e5;
    color: black;
  }

  .chat-input {
    display: flex;
    padding: 10px;
    border-top: 1px solid #dcdfe6;
    gap: 10px;
  }
</style>
