import { defineStore } from 'pinia'

// 定义消息类型
export interface UserMessage {
  type: 'user'
  content: string
  timestamp: Date
}

export interface AiResponse {
  type: 'ai'
  content: string
  status: string
  timestamp: Date
}

export type ChatMessage = UserMessage | AiResponse

// 定义聊天状态存储
export const useChatStore = defineStore('chat', {
  state: () => ({
    chatHistory: [] as ChatMessage[]
  }),
  actions: {
    // 添加用户消息
    addUserMessage(content: string) {
      const userMessage: UserMessage = {
        type: 'user',
        content,
        timestamp: new Date()
      }
      this.chatHistory.push(userMessage)
    },
    // 添加 AI 回复
    addAiResponse(content: string, status: string) {
      const aiResponse: AiResponse = {
        type: 'ai',
        content,
        status,
        timestamp: new Date()
      }
      this.chatHistory.push(aiResponse)
    },
    // 清空聊天历史
    clearChatHistory() {
      this.chatHistory = []
    }
  }
})