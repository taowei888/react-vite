import ReactDOM from 'react-dom/client'
import './index.css'

const Message = ({ text }: { text: string }) => {
  return <div className="message-content">{text}</div>
}

interface MessageInstance {
  id: number
  container: HTMLDivElement
  root: ReactDOM.Root
}

let messageQueue: MessageInstance[] = []
let idCounter = 0

export const showMessage = (text: string) => {
  const container = document.createElement('div')
  container.className = 'global-message'
  
  // 计算垂直偏移，避免重叠
  const offset = 20 + messageQueue.length * 50
  container.style.top = `${offset}px`
  
  document.body.appendChild(container)
  
  const root = ReactDOM.createRoot(container)
  root.render(<Message text={text} />)
  
  const instance = { id: idCounter++, container, root }
  messageQueue.push(instance)
  
  // 3秒后自动销毁
  setTimeout(() => {
    instance.root.unmount()
    if (document.body.contains(instance.container)) {
      document.body.removeChild(instance.container)
    }
    messageQueue = messageQueue.filter(item => item.id !== instance.id)
    
    // 销毁后重新计算剩余消息的位置 (简单逻辑：仅移除，不做位置回弹)
  }, 3000)
}

// 模拟文档中的全局挂载
(window as any).onMessage = showMessage
