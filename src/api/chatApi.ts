import axios from 'axios'

// 后端 API 地址（使用 Vite 代理）
const API_URL = '/api/chat'

// 定义请求参数接口
export interface ChatRequest {
  message: string
}

// 定义响应接口
export interface ChatResponse {
  content: string
  status: string
}

// 发送聊天请求
export const sendChatRequest = async (message: string): Promise<ChatResponse> => {
  try {
    const response = await axios.post<ChatResponse>(API_URL, {
      message
    }, {
      headers: {
        'Content-Type': 'application/json'
      }
    })
    return response.data
  } catch (error) {
    console.error('发送聊天请求失败:', error)
    throw new Error('服务器异常，请稍后再试')
  }
}