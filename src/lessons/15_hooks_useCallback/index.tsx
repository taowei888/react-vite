import React, { useState, useCallback, memo } from 'react'

/**
 * useCallback 核心用法 (精简版)
 * 1. 作用：缓存函数引用。仅在依赖项改变时返回新函数。
 * 2. 目的：防止因函数引用变动导致【被 memo 包裹的子组件】发生无意义的重新渲染。
 * 3. 注意：如果子组件没有使用 React.memo，那么使用 useCallback 几乎没有性能收益。
 */

// 1. 子组件：使用 React.memo 包裹
// 只有当 Props (onClick) 发生变化时，它才会重新渲染
const ClearButton = memo(({ onClear }: { onClick: () => void }) => {
  console.log('🔘 [Child] ClearButton 渲染了')
  return (
    <button onClick={onClear} style={{ marginTop: '10px' }}>
      重置积分
    </button>
  )
})

// 2. 父组件
export default function UseCallbackLesson() {
  const [inputValue, setInputValue] = useState('')
  const [score, setScore] = useState(100)

  // 【核心】使用 useCallback 缓存函数
  // 即使 inputValue 改变导致父组件重新渲染，handleClear 的引用地址依然保持不变
  const handleClear = useCallback(() => {
    setScore(0)
  }, []) // 依赖项为空，表示函数引用永不改变

  return (
    <div style={{ textAlign: 'left', padding: '20px' }}>
      <h2>useCallback 函数缓存演示</h2>
      
      <div style={{ marginBottom: '20px' }}>
        <label>打字输入 (仅触发父组件渲染): </label>
        <input 
          type="text" 
          value={inputValue} 
          onChange={(e) => setInputValue(e.target.value)} 
          placeholder="在这里输入..."
        />
      </div>

      <div style={{ background: '#1a1a1a', padding: '15px', borderRadius: '8px' }}>
        <p>当前积分: <b style={{ color: '#646cff' }}>{score}</b></p>
        <button onClick={() => setScore(s => s + 10)}>增加积分</button>
        <br />
        
        {/* 将缓存后的函数传给 memo 子组件 */}
        <ClearButton onClear={handleClear} />
      </div>

      <div style={{ marginTop: '30px', padding: '15px', background: '#333', borderRadius: '8px' }}>
        <h4>💡 性能实验：</h4>
        <ul style={{ color: '#ccc', fontSize: '0.9rem' }}>
          <li><b>步骤 1</b>：在输入框打字。观察控制台，你会发现没有任何输出。说明 <code>ClearButton</code> 避开了无效渲染。</li>
          <li><b>步骤 2</b>：尝试把 <code>handleClear</code> 的 <code>useCallback</code> 去掉，直接写普通函数。</li>
          <li><b>结果</b>：再去输入框打字，你会发现每打一个字，控制台都会打印“ClearButton 渲染了”。</li>
          <li><b>结论</b>：<code>useCallback</code> 必须配合 <code>React.memo</code> 使用才有意义。</li>
        </ul>
      </div>
    </div>
  )
}
