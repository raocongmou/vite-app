import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
// import App from './App-directives自定义指令.vue'
// import App from './App.vue'
import router from './router'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

const test = (x: number, y: number) => {
    return (target: any) => {
        target.num = x + y;
    }
}

// @test class A {};
// console.log("A", A);

createApp(App).use(router).use(ElementPlus).mount('#app')
