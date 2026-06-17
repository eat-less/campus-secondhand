import axios from 'axios';

// 创建axios实例
const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// 请求拦截器：添加token
api.interceptors.request.use(
  config => {
    const token = sessionStorage.getItem('access_token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  error => {
    return Promise.reject(error);
  }
);

// 响应拦截器：处理token过期等问题
api.interceptors.response.use(
  response => {
    return response;
  },
  error => {
    // 只有在需要认证的请求中处理 401 错误
    // 商品详情等公开接口不需要重定向到登录页面
    if (error.response && error.response.status === 401) {
      // 清除会话存储的token
      sessionStorage.removeItem('access_token');
      sessionStorage.removeItem('refresh_token');
      sessionStorage.removeItem('user');
      sessionStorage.removeItem('profile');
      sessionStorage.removeItem('user_info');
      // 跳转到登录页面
      // 暂时注释掉，以便查看具体的错误信息
      // window.location.href = '/login';
      console.error('未授权错误:', error);
    }
    return Promise.reject(error);
  }
);

export default api;
