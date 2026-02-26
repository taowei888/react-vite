import { useState, useEffect } from 'react'

/**
 * useEffect 核心用法 (精简版)
 * 1. 处理副作用：操作 DOM、定时器、数据请求。
 * 2. 生命周期模拟：挂载 (Mount)、更新 (Update)、卸载 (Unmount)。
 * 3. 清理机制：防止内存泄漏和逻辑重复执行。
 */

export default function UseEffectLesson() {
  const [activeTab, setActiveTab] = useState('Tab1')
  const [windowWidth, setWindowWidth] = useState(window.innerWidth)

  // 1. 挂载与卸载 (空依赖数组 [])
  // 场景：绑定全局事件，组件销毁时必须解绑
  useEffect(() => {
    const handleResize = () => {
      console.log('窗口大小改变了')
      setWindowWidth(window.innerWidth)
    }
    
    window.addEventListener('resize', handleResize)
    console.log('🔵 组件已挂载：已绑定窗口监听')

    // 清理函数：组件卸载或下次 Effect 执行前调用
    return () => {
      window.removeEventListener('resize', handleResize)
      console.log('🔴 组件已卸载：已移除窗口监听')
    }
  }, [])

  // 2. 依赖项监听 (带依赖项 [activeTab])
  // 场景：当特定状态改变时触发逻辑 (如数据请求)
  useEffect(() => {
    console.log(`🟡 状态更新：当前 Tab 是 ${activeTab}`)
    
    // 模拟一个定时器副作用
    const timer = setInterval(() => {
      console.log(`[${activeTab}] 心跳检测中...`)
    }, 2000)

    // 清理函数：在 activeTab 改变导致下次 Effect 执行前，先清理掉旧的定时器
    return () => {
      clearInterval(timer)
      console.log(`🧹 清理：已停止 ${activeTab} 的心跳检测`)
    }
  }, [activeTab])

  // 3. 每次渲染都执行 (无依赖数组) - 慎用！
  // 场景：用于日志统计或非常规同步
  useEffect(() => {
    console.log('⚪️ 任意渲染执行：组件进行了重绘')
  })

  return (
    <div style={{ textAlign: 'left', padding: '20px' }}>
      <h2>useEffect 生命周期与清理演示</h2>
      
      <div style={{ marginBottom: '20px', padding: '10px', background: '#1a1a1a', borderRadius: '8px' }}>
        <p>当前窗口宽度: <b>{windowWidth}px</b></p>
        <p>活跃标签页: <b>{activeTab}</b></p>
      </div>

      <button onClick={() => setActiveTab('Tab1')} style={{ marginRight: '10px', borderColor: activeTab === 'Tab1' ? '#646cff' : '#333' }}>
        切换到 Tab1
      </button>
      <button onClick={() => setActiveTab('Tab2')} style={{ borderColor: activeTab === 'Tab2' ? '#646cff' : '#333' }}>
        切换到 Tab2
      </button>

      <div style={{ marginTop: '30px', color: '#888', fontSize: '0.9rem' }}>
        <p>💡 <b>核心实验：</b></p>
        <ul style={{ color: '#aaa' }}>
          <li><b>观察控制台</b>：点击切换 Tab，看看“清理”和“更新”的执行顺序。</li>
          <li><b>窗口缩放</b>：拖动浏览器窗口，观察 resize 事件的响应。</li>
          <li><b>重要提示</b>：永远不要忘记返回清理函数，否则会导致内存泄漏（如不停增加的定时器）。</li>
        </ul>
      </div>
    </div>
  )
}
