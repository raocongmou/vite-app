// request.js
import axios from 'axios';

// 创建 axios 实例
const request = axios.create({
//   baseURL: 'ws://localhost:8080/ws', // 接口基础地址，可用环境变量配置
  timeout: 10000, // 请求超时时间，10秒
  headers: {
    'Content-Type': 'application/json',
  },
});

// 请求拦截器
request.interceptors.request.use(
  config => {
    // 可以在这里添加 token
    const token = '111111'; // 或者从 vuex/store 中获取
    // const token = localStorage.getItem('token'); // 或者从 vuex/store 中获取
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  error => {
    console.error('请求错误：', error);
    return Promise.reject(error);
  }
);

// 响应拦截器
request.interceptors.response.use(
  response => {
    // 这里可以统一处理后端返回的状态码
    const { data, status } = response;

    // 业务逻辑错误处理
    if (status === 200) {
      // 假设后端返回 { code, msg, data } 格式
      if (data.code && data.code !== 200) {
        // 提示错误信息
        console.error(data.msg || '请求错误');
        return Promise.reject(data);
      }
      return data;
    }

    return response;
  },
  error => {
    console.log('error', error);
    // HTTP 错误统一处理
    if (error.response) {
      const { status, data } = error.response;
      switch (status) {
        case 401:
          console.error('未授权，请重新登录');
          break;
        case 403:
          console.error('拒绝访问');
          break;
        case 404:
          console.error('请求资源不存在');
          break;
        case 500:
          console.error('服务器错误');
          break;
        default:
          console.error(data?.msg || '请求错误');
      }
    } else {
      console.error('网络错误或请求超时');
    }
    return Promise.reject(error);
  }
);

export default request;
