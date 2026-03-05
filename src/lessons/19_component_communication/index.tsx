import React, { useState, useEffect } from 'react'

/**
 * 组件通信 (Component Communication) 核心用法
 * 1. 父传子 (Props)：传递基础值、对象、函数、JSX (children)。
 * 2. 子传父 (Callbacks)：通过调用父组件传入的回调函数回传数据。
 * 3. 兄弟组件 (Event Bus)：利用原生 CustomEvent 实现非父子层级的解耦通信。
 */

// --- 1. 子组件：演示 Props 与 回调 ---
interface ChildProps {
  title?: string
  onMessage: (msg: string) => void
  children?: React.ReactNode
}

const Child: React.FC<ChildProps> = ({ title = '默认子标题', onMessage, children }) => {
  return (
    <div style={{ border: '1px solid #444', padding: '10px', marginBottom: '10px' }}>
      <h4>{title}</h4>
      <div style={{ color: '#888' }}>{children}</div>
      <button onClick={() => onMessage('来自子组件的消息')}>回传给父组件</button>
    </div>
  )
}

// --- 2. 兄弟组件 A：演示发布订阅 (发布者) ---
const SiblingA = () => {
  const handlePublish = () => {
    // 使用 CustomEvent 传递数据
    const customEvent = new CustomEvent('global-broadcast', { 
      detail: { data: '这是来自兄弟 A 的广播', time: new Date().toLocaleTimeString() } 
    })
    window.dispatchEvent(customEvent)
  }

  return (
    <div style={{ background: '#1a1a1a', padding: '10px', marginBottom: '10px' }}>
      <p>兄弟 A (发布者)</p>
      <button onClick={handlePublish}>派发全局事件</button>
    </div>
  )
}

// --- 3. 兄弟组件 B：演示发布订阅 (订阅者) ---
const SiblingB = () => {
  const [log, setLog] = useState('等待广播...')

  useEffect(() => {
    const handleBroadcast = (e: any) => {
      setLog(`收到: ${e.detail.data} (${e.detail.time})`)
    }
    // 监听事件
    window.addEventListener('global-broadcast', handleBroadcast)
    // 【重要】清理监听，防止内存泄漏
    return () => window.removeEventListener('global-broadcast', handleBroadcast)
  }, [])

  return (
    <div style={{ background: '#1a1a1a', padding: '10px' }}>
      <p>兄弟 B (订阅者)</p>
      <code style={{ color: '#646cff' }}>{log}</code>
    </div>
  )
}

// --- 4. 主父组件 ---
export default function ComponentCommunicationLesson() {
  const [parentLog, setParentLog] = useState('尚未收到子组件消息')

  return (
    <div style={{ textAlign: 'left', padding: '20px' }}>
      <h2>组件通信全方案演示</h2>

      <section>
        <h3>1. 父子通信 (Props & Callback)</h3>
        <p>父组件状态: <mark>{parentLog}</mark></p>
        
        {/* 传递字符串、回调函数、以及 JSX (children) */}
        <Child 
          title="自定义子组件标题" 
          onMessage={(msg) => setParentLog(msg)}
        >
          <p>我是通过 <b>props.children</b> 传入的内容</p>
        </Child>
      </section>

      <hr style={{ margin: '20px 0', borderColor: '#333' }} />

      <section>
        <h3>2. 兄弟通信 (Event Bus 模式)</h3>
        <p style={{ fontSize: '0.8rem', color: '#888' }}>
          💡 原理：通过 <code>window.dispatchEvent</code> 实现跨组件解耦通信。
        </p>
        <SiblingA />
        <SiblingB />
      </section>

      <div style={{ marginTop: '40px', padding: '15px', background: '#333', borderRadius: '8px' }}>
        <h4>💡 总结建议：</h4>
        <ul style={{ color: '#ccc', fontSize: '0.9rem' }}>
          <li><b>单向数据流</b>：Props 应该视为只读，子组件严禁直接修改 Props。</li>
          <li><b>插槽模式</b>：利用 <code>children</code> 提高组件的通用性。</li>
          <li><b>关于兄弟通信</b>：Event Bus 模式虽然简单，但容易导致逻辑难以追踪。在 React 中，通常首选<b>状态提升 (Lifting State Up)</b> 或 <b>Context</b>。</li>
        </ul>
      </div>
    </div>
  )
}
