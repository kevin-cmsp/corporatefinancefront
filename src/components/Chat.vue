<template>
  <div class="chat-container">
    <!-- 对话历史区域 -->
    <div class="chat-history" ref="chatHistoryRef">
      <div
        v-for="(message, index) in chatHistory"
        :key="index"
        :class="[
          'message',
          message.type === 'user' ? 'user-message' : 'ai-message'
        ]"
      >
        <!-- 消息内容 -->
        <div class="message-bubble">
          <div
            :class="[
              isMarkdown(message.content) ? 'markdown-content' : 'text-content'
            ]"
            v-html="isMarkdown(message.content) ? renderMarkdown(message.content) : message.content"
          ></div>
          <!-- 时间戳在气泡内右上角 -->
          <div class="message-timestamp">
            {{ formatTimestamp(message.timestamp) }}
          </div>
        </div>
      </div>
    </div>
    
    <!-- 输入区域 -->
    <div class="chat-input-area">
      <el-input
        v-model="inputMessage"
        type="textarea"
        class="chat-input"
        placeholder="请输入您的问题..."
        @keyup.enter.exact="handleSend"
        :rows="1"
      ></el-input>
      <el-button
        type="primary"
        @click="handleSend"
        :disabled="!inputMessage.trim()"
      >
        发送
      </el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, nextTick, onMounted } from 'vue'
import { useChatStore } from '../store/chatStore'
import { sendChatRequest } from '../api/chatApi'
import { isMarkdown, renderMarkdown } from '../utils/markdownRenderer'
import { ElMessage } from 'element-plus'

// 聊天状态存储
const chatStore = useChatStore()
const chatHistory = computed(() => chatStore.chatHistory)

// 输入消息
const inputMessage = ref('')
// 聊天历史滚动引用
const chatHistoryRef = ref<HTMLElement>()

// 格式化时间戳
const formatTimestamp = (date: Date): string => {
  return date.toLocaleTimeString('zh-CN', {
    hour: '2-digit',
    minute: '2-digit'
  })
}

// 滚动到聊天历史底部
const scrollToBottom = async () => {
  await nextTick()
  if (chatHistoryRef.value) {
    chatHistoryRef.value.scrollTop = chatHistoryRef.value.scrollHeight
  }
}

// 处理发送消息
const handleSend = async () => {
  const message = inputMessage.value.trim()
  if (!message) return
  
  // 添加用户消息到历史
  chatStore.addUserMessage(message)
  // 清空输入框
  inputMessage.value = ''
  // 滚动到底部
  await scrollToBottom()
  
  try {
    // 发送请求到后端
    const response = await sendChatRequest(message)
    // 添加 AI 回复到历史
    chatStore.addAiResponse(response.content, response.status)
  } catch (error) {
    // 显示错误提示
    ElMessage.error('服务器异常，请稍后再试')
    // 添加错误消息到历史
    chatStore.addAiResponse('服务器异常，请稍后再试', 'error')
  } finally {
    // 滚动到底部
    await scrollToBottom()
  }
}

// 组件挂载后滚动到底部
onMounted(() => {
  scrollToBottom()
})
</script>

<style scoped>
/* 对话历史区域 */
.chat-history {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  background-color: #f5f5f5;
}

.chat-history::-webkit-scrollbar {
  width: 6px;
}

.chat-history::-webkit-scrollbar-track {
  background: transparent;
}

.chat-history::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.2);
  border-radius: 3px;
}

.chat-history::-webkit-scrollbar-thumb:hover {
  background: rgba(0, 0, 0, 0.3);
}

/* 消息容器 */
.message {
  display: flex;
  max-width: 70%;
  animation: fadeIn 0.2s ease-in-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* AI 消息（左侧） */
.ai-message {
  align-self: flex-start;
}

/* 用户消息（右侧） */
.user-message {
  align-self: flex-end;
  flex-direction: row-reverse;
}

/* 消息气泡 */
.message-bubble {
  position: relative;
  padding: 12px 16px;
  border-radius: 12px;
  max-width: 100%;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.ai-message .message-bubble {
  background-color: #ffffff;
  border: 1px solid #e4e7ed;
  border-bottom-left-radius: 4px;
}

.user-message .message-bubble {
  background-color: #95ec69;
  border-bottom-right-radius: 4px;
}

/* 消息内容 */
.markdown-content,
.text-content {
  word-wrap: break-word;
  line-height: 1.6;
  font-size: 14px;
  color: #333;
}

.user-message .markdown-content,
.user-message .text-content {
  color: #000;
}

/* 时间戳样式 */
.message-timestamp {
  font-size: 11px;
  color: #999;
  margin-top: 6px;
  text-align: right;
}

.ai-message .message-timestamp {
  color: #b2b2b2;
}

.user-message .message-timestamp {
  color: rgba(0, 0, 0, 0.5);
}

/* Markdown 内容样式 */
.markdown-content {
  white-space: pre-wrap;
}

.markdown-content h1,
.markdown-content h2,
.markdown-content h3,
.markdown-content h4,
.markdown-content h5,
.markdown-content h6 {
  margin-top: 10px;
  margin-bottom: 6px;
  font-weight: 600;
  font-size: 14px;
}

.markdown-content p {
  margin-bottom: 8px;
}

.markdown-content ul,
.markdown-content ol {
  margin-bottom: 8px;
  padding-left: 20px;
}

.markdown-content li {
  margin-bottom: 4px;
}

.markdown-content code {
  background-color: rgba(0, 0, 0, 0.06);
  padding: 2px 4px;
  border-radius: 3px;
  font-family: 'Courier New', Courier, monospace;
  font-size: 13px;
}

.markdown-content pre {
  background-color: #f6f8fa;
  padding: 10px;
  border-radius: 6px;
  overflow-x: auto;
  margin-bottom: 8px;
  border: 1px solid #e4e7ed;
}

.markdown-content pre code {
  background-color: transparent;
  padding: 0;
}

.markdown-content blockquote {
  border-left: 3px solid #95ec69;
  padding-left: 10px;
  margin-bottom: 8px;
  color: #666;
}

.markdown-content table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 8px;
  font-size: 13px;
}

.markdown-content th,
.markdown-content td {
  border: 1px solid #e4e7ed;
  padding: 6px;
  text-align: left;
}

.markdown-content th {
  background-color: #f5f7fa;
  font-weight: 600;
}

/* 普通文本内容 */
.text-content {
  white-space: pre-line;
}
</style>