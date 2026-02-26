import { useState, useRef, useEffect } from 'react'

/**
 * useRef 核心用法 (精简版)
 * 1. 访问 DOM：直接操作原生 DOM 节点。
 * 2. 存储持久化数据：在多次渲染间共享数据，但修改它【不会】触发重新渲染。
 * 3. 规避闭包问题：在定时器等异步逻辑中保持引用的一致性。
 */

export default function UseRefLesson() {
  const [count, setCount] = useState(0)
  
  // 1. 用于访问 DOM 元素
  const inputRef = useRef<HTMLInputElement>(null)

  // 2. 用于存储持久化变量 (不触发 UI 更新)
  // 场景：记录上一次的值，或者存储定时器 ID
  const prevCountRef = useRef(0)
  const timerRef = useRef<number | null>(null)

  // 挂载后自动聚焦
  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  // 记录“上一次”的 count
  useEffect(() => {
    prevCountRef.current = count
  }, [count])

  const startTimer = () => {
    if (timerRef.current) return // 防止重复开启
    timerRef.current = window.setInterval(() => {
      setCount(c => c + 1)
    }, 1000)
  }

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
  }

  return (
    <div style={{ textAlign: 'left', padding: '20px' }}>
      <h2>useRef 多场景实战演示</h2>

      <section>
        <h4>1. 操作 DOM (自动聚焦)</h4>
        <input ref={inputRef} placeholder="页面加载后我自动聚焦" style={{ padding: '8px', width: '200px' }} />
        <button onClick={() => inputRef.current?.focus()} style={{ marginLeft: '10px' }}>手动聚焦</button>
      </section>

      <hr style={{ margin: '20px 0' }} />

      <section>
        <h4>2. 存储持久化数据 (不触发渲染)</h4>
        <p>当前计数: <b>{count}</b></p>
        <p>上一次计数 (通过 Ref 记录): <b>{prevCountRef.current}</b></p>
        
        <button onClick={startTimer}>开始计时</button>
        <button onClick={stopTimer} style={{ marginLeft: '10px' }}>停止计时</button>
        <p style={{ color: '#888', fontSize: '0.8rem' }}>
          💡 <b>原理：</b>修改 <code>timerRef.current</code> 不会触发组件重新渲染，
          但它能保证在组件更新后，我们依然能拿到同一个定时器 ID 进行清理。
        </p>
      </section>

      <div style={{ marginTop: '30px', padding: '15px', background: '#1a1a1a', borderRadius: '8px' }}>
        <h4>什么时候该用它？</h4>
        <ul style={{ color: '#aaa', fontSize: '0.9rem' }}>
          <li><b>操作 DOM</b>：聚焦、滚动、测量尺寸。</li>
          <li><b>存储非 UI 状态</b>：定时器 ID、Socket 连接、上一次的 Props 等。</li>
          <li><b>性能优化</b>：如果你需要一个变量随组件存活，但不希望它的变动导致重新渲染。</li>
        </ul>
      </div>
    </div>
  )
}
