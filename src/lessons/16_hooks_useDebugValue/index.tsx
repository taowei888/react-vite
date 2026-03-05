import { useState, useEffect, useDebugValue } from 'react'

/**
 * useDebugValue 核心用法 (精简版)
 * 1. 目的：在 React DevTools 中为自定义 Hook 提供友好的调试信息。
 * 2. 场景：仅在自定义 Hook 中使用。
 * 3. 性能：支持格式化函数 (formatter)，该函数仅在开发者工具打开时执行。
 */

// 1. 自定义 Hook：检测在线状态
function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine)

  useEffect(() => {
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  // 【核心】在 React DevTools 中显示该 Hook 的状态
  // 基础用法：直接传入值
  // useDebugValue(isOnline ? 'Online' : 'Offline')

  // 进阶用法：使用格式化函数 (当计算开销较大时推荐)
  useDebugValue(isOnline, (status) => {
    return status ? '✅ 联网状态' : '❌ 离线状态'
  })

  return isOnline
}

// 2. 演示组件
export default function UseDebugValueLesson() {
  const isOnline = useOnlineStatus()

  return (
    <div style={{ textAlign: 'left', padding: '20px' }}>
      <h2>useDebugValue 调试钩子演示</h2>
      <p style={{ color: '#888' }}>
        该 Hook 不会改变 UI 渲染，它的作用仅在 <b>React DevTools</b> 中体现。
      </p>

      <div style={{ 
        padding: '15px', 
        borderRadius: '8px', 
        background: isOnline ? '#1b4332' : '#432818',
        color: 'white',
        fontWeight: 'bold'
      }}>
        当前连接: {isOnline ? 'ONLINE' : 'OFFLINE'}
      </div>

      <div style={{ marginTop: '30px', padding: '15px', background: '#1a1a1a', borderRadius: '8px' }}>
        <h4>如何查看效果？</h4>
        <ol style={{ color: '#aaa', fontSize: '0.9rem' }}>
          <li>打开 Chrome 开发者工具。</li>
          <li>切换到 <b>Components</b> 面板（需安装 React DevTools）。</li>
          <li>选中 <code>UseDebugValueLesson</code> 组件。</li>
          <li>在右侧的 <b>Hooks</b> 列表中找到 <code>OnlineStatus</code>，你会看到格式化后的调试信息。</li>
        </ol>
      </div>
    </div>
  )
}
