<template>
  <div class="chat-container">
    <div class="messages">
      <div v-for="(msg, i) in messages" :key="i">
        <strong>{{ msg.senderId }}:</strong>
        {{ msg.content }}
      </div>
    </div>
    <el-input
      v-model="inputMessage"
      @keyup.enter="sendMessage"
      placeholder="输入消息"
    />
    <el-button type="primary" @click="sendMessage">发送</el-button>
  </div>
</template>

<script setup lang="ts">
  import { ref, onMounted } from 'vue'
  import { useWebSocket } from '../api/useWebSocket'

  const inputMessage = ref('')
  const { connect, send, messages } = useWebSocket()

  onMounted(() => connect())

  const sendMessage = () => {
    if (!inputMessage.value) return
    send({
      senderId: localStorage.getItem('userId'),
      receiverId: null,
      content: inputMessage.value,
    })
    inputMessage.value = ''
  }
</script>

<style scoped>
  .chat-container {
    width: 400px;
    margin: 0 auto;
  }
  .messages {
    height: 400px;
    overflow-y: auto;
    border: 1px solid #dcdfe6;
    margin-bottom: 10px;
    padding: 5px;
  }
</style>
