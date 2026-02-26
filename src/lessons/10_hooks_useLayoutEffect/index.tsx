import { useState, useEffect, useLayoutEffect, useRef } from 'react'

/**
 * useLayoutEffect 核心用法 (精简版)
 * 1. 执行时机：在 DOM 更新后，浏览器绘制 (Paint) 之前同步执行。
 * 2. 核心用途：读取 DOM 布局并进行同步修改，防止视觉闪烁 (Flicker)。
 * 3. 性能注意：因为它会阻塞浏览器绘制，应优先使用 useEffect，除非遇到布局闪烁问题。
 */

export default function UseLayoutEffectLesson() {
  const [boxColor, setBoxColor] = useState('lightgray')
  const boxRef = useRef<HTMLDivElement>(null)

  // --- 场景：根据盒子位置同步修改样式 ---

  // 1. 使用 useEffect (异步)：
  // 浏览器先画出灰色的盒子 -> useEffect 运行 -> 修改颜色 -> 浏览器再画出紫色的盒子
  // 在性能一般的设备上，用户可能会看到盒子闪烁了一下（灰变紫）
  /*
  useEffect(() => {
    if (boxRef.current) {
      setBoxColor('mediumpurple')
    }
  }, [])
  */

  // 2. 使用 useLayoutEffect (同步)：
  // DOM 更新 -> useLayoutEffect 立即运行并修改状态 -> 触发二次同步渲染 -> 浏览器最后只画一次紫色盒子
  // 用户完全看不到中间状态，没有闪烁。
  useLayoutEffect(() => {
    if (boxRef.current) {
      // 模拟读取布局并根据布局做决定
      const rect = boxRef.current.getBoundingClientRect()
      console.log('DOM 已更新，但屏幕尚未绘制，高度为:', rect.height)
      setBoxColor('mediumpurple')
    }
  }, [])

  return (
    <div style={{ padding: '20px', textAlign: 'left' }}>
      <h2>useLayoutEffect 防闪烁演示</h2>
      <p style={{ color: '#888' }}>该示例展示了在屏幕绘制前同步调整样式</p>

      <div 
        ref={boxRef}
        style={{ 
          width: '200px', 
          height: '100px', 
          background: boxColor, // 初始为 lightgray
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '8px',
          color: 'white',
          fontWeight: 'bold'
        }}
      >
        {boxColor === 'mediumpurple' ? '修正后的布局' : '原始布局'}
      </div>

      <div style={{ marginTop: '30px', padding: '15px', background: '#1a1a1a', borderRadius: '8px' }}>
        <h4>什么时候该用它？</h4>
        <ul style={{ color: '#aaa', fontSize: '0.9rem' }}>
          <li><b>测量布局</b>：获取 <code>getBoundingClientRect</code> 并据此更新状态。</li>
          <li><b>修复闪烁</b>：如果你发现某个样式调整在 <code>useEffect</code> 中会导致短暂的跳动或白屏。</li>
          <li><b>同步逻辑</b>：需要确保逻辑在用户看到 UI 之前必须执行完毕。</li>
        </ul>
      </div>
    </div>
  )
}
