<!-- <script lang="ts" setup>

</script>

<template>
  <RouterView />
</template> -->


<template>
  <div>
    <el-input v-model="username" placeholder="输入用户名" />
    <el-button type="primary" @click="doLogin">登录</el-button>
    <Chat v-if="loggedIn"/>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import Chat from './components/Chat.vue';
import { login } from './api/login';

const username = ref('');
const loggedIn = ref(false);

const doLogin = async ()=>{
    if(!username.value) return;
    await login(username.value);
    loggedIn.value = true;
};
</script>