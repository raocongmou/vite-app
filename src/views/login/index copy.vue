<template>
  <div class="login-container">
    <el-card class="login-card" shadow="hover">
      <h2 class="login-title">系统登录</h2>

      <el-form
        ref="formRef"
        :model="form"
        :rules="rules"
        label-position="left"
        label-width="80px"
        class="login-form"
      >
        <el-form-item label="用户名" prop="username">
          <el-input
            v-model="form.username"
            placeholder="请输入用户名"
            clearable
          >
            <template #prefix>
              <el-icon><User /></el-icon>
            </template>
          </el-input>
        </el-form-item>

        <el-form-item label="密码" prop="password">
          <el-input
            v-model="form.password"
            type="password"
            placeholder="请输入密码"
            show-password
            clearable
          >
            <template #prefix>
              <el-icon><Lock /></el-icon>
            </template>
          </el-input>
        </el-form-item>

        <el-form-item>
          <el-button
            type="primary"
            :loading="loading"
            class="login-btn"
            @click="handleLogin"
          >
            登录
          </el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
  import { onMounted, reactive, ref } from 'vue'
  import { ElMessage } from 'element-plus'
  import { User, Lock } from '@element-plus/icons-vue'
  // import { getWebSocketConnect } from '@/api/websocket'

  const formRef = ref()
  const loading = ref(false)

  const form = reactive({
    username: '',
    password: '',
  })

  const rules = {
    username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
    password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
  }

  class WebSocketMessage {
    constructor() {
      this.webSocketConnection()
    }

    webSocketConnection() {
      const websocket = new WebSocket('ws://localhost:8080/ws')
      console.log('websocket', websocket)
    }
  }

  onMounted(() => {
    new WebSocketMessage()
  })

  const handleLogin = async () => {
    await formRef.value.validate((valid) => {
      if (!valid) return
      loading.value = true
      setTimeout(() => {
        loading.value = false
        ElMessage.success(`欢迎回来，${form.username}`)
      }, 1200)
    })
  }
</script>

<style scoped>
  .login-container {
    position: fixed; /* 固定定位，让背景始终覆盖整个视口 */
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center; /* 水平居中 */
    align-items: center; /* 垂直居中 */
    background: linear-gradient(135deg, #74b9ff, #a29bfe);
    background-repeat: no-repeat;
    background-size: cover; /* 背景拉伸填满 */
    background-attachment: fixed; /* 滚动时固定 */
    overflow: hidden; /* 防止滚动条 */
  }

  .login-card {
    width: 400px;
    max-width: 90%; /* 移动端自适应 */
    padding: 30px 40px;
    border-radius: 18px;
    background-color: #fff;
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  }

  .login-title {
    text-align: center;
    font-size: 24px;
    margin-bottom: 25px;
    color: #3b82f6;
    font-weight: 700;
    letter-spacing: 1px;
  }

  .login-btn {
    width: 100%;
    border-radius: 8px;
    height: 40px;
    font-size: 16px;
    letter-spacing: 1px;
  }
</style>
