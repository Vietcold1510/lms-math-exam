// lib/apiClient.ts
import axios from 'axios';

const apiClient = axios.create({
  // SAI:
  // baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api',

  // ĐÚNG:
  // Chỉ cần trỏ đến /api. 
  // Axios sẽ tự động sử dụng domain hiện tại (http://localhost:3000)
  baseURL: '/api', 
  
  headers: {
    'Content-Type': 'application/json',
  },
});

export default apiClient;