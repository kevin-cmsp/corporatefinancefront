import { marked } from 'marked'

// 配置 marked 选项，启用安全模式
marked.setOptions({
  sanitize: true, // 启用安全模式，防止 XSS 攻击
  breaks: true, // 自动将换行符转换为 <br>
  gfm: true, // 启用 GitHub Flavored Markdown
  headerIds: false // 禁用标题 ID
})

/**
 * 检查内容是否包含 Markdown 语法
 * @param content 要检查的内容
 * @returns 是否包含 Markdown 语法
 */
export const isMarkdown = (content: string): boolean => {
  // 检查常见的 Markdown 语法特征
  const markdownPatterns = [
    /^#{1,6}\s/, // 标题
    /^\s*[*+-]\s/, // 无序列表
    /^\s*\d+\.\s/, // 有序列表
    /^>\s/, // 引用
    /\[.*\]\(.*\)/, // 链接
    /!\[.*\]\(.*\)/, // 图片
    /\*\*.*\*\*/, // 粗体
    /\*.*\*/, // 斜体
    /`.*`/, // 行内代码
    /^```/, // 代码块
    /^\|.*\|/ // 表格
  ]
  
  return markdownPatterns.some(pattern => pattern.test(content))
}

/**
 * 渲染 Markdown 内容
 * @param content Markdown 内容
 * @returns 渲染后的 HTML 字符串
 */
export const renderMarkdown = (content: string): string => {
  return marked(content)
}

/**
 * 处理文本内容，保留换行符
 * @param content 文本内容
 * @returns 处理后的内容
 */
export const processTextContent = (content: string): string => {
  return content
}