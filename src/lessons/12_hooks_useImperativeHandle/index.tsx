import { useState, useImperativeHandle, useRef } from 'react'

/**
 * useImperativeHandle 核心用法 (React 19 精简版)
 * 1. 暴露子组件方法：让父组件能主动调用子组件内部定义的逻辑。
 * 2. React 19 新特性：不再需要 forwardRef，ref 可以作为普通 Prop 传递。
 * 3. 封装性：父组件只能访问暴露出来的部分，保持子组件内部状态的私有性。
 */

// 1. 定义暴露给父组件的句柄接口
interface SearchInputHandle {
  focus: () => void
  clear: () => void
  getValue: () => string
}

// 2. 子组件 (React 19 直接从 Props 获取 ref)
function SearchInput({ ref }: { ref: React.RefObject<SearchInputHandle | null> }) {
  const [query, setQuery] = useState('')
  const inputInternalRef = useRef<HTMLInputElement>(null)

  // 【核心】暴露特定 API 给父组件
  useImperativeHandle(ref, () => ({
    focus: () => {
      inputInternalRef.current?.focus()
    },
    clear: () => {
      setQuery('')
    },
    getValue: () => query
  }), [query]) // 依赖项：确保 getValue 能拿到最新的 query

  return (
    <div style={{ border: '1px solid #444', padding: '10px', borderRadius: '4px' }}>
      <span>子组件输入框：</span>
      <input 
        ref={inputInternalRef}
        type="text" 
        value={query} 
        onChange={(e) => setQuery(e.target.value)} 
        placeholder="在这里输入..."
      />
    </div>
  )
}

// 3. 父组件
export default function UseImperativeHandleLesson() {
  const searchRef = useRef<SearchInputHandle>(null)

  const handleAction = (type: 'focus' | 'clear' | 'get') => {
    if (!searchRef.current) return

    switch (type) {
      case 'focus':
        searchRef.current.focus()
        break
      case 'clear':
        searchRef.current.clear()
        break
      case 'get':
        alert(`获取到的值是: ${searchRef.current.getValue()}`)
        break
    }
  }

  return (
    <div style={{ textAlign: 'left', padding: '20px' }}>
      <h2>useImperativeHandle (React 19) 实战</h2>
      <p style={{ color: '#888' }}>父组件直接调用子组件的方法</p>

      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <button onClick={() => handleAction('focus')}>父组件触发聚焦</button>
        <button onClick={() => handleAction('clear')}>父组件触发清空</button>
        <button onClick={() => handleAction('get')}>父组件获取值</button>
      </div>

      <hr style={{ margin: '20px 0' }} />

      {/* 像传递普通 Prop 一样传递 ref */}
      <SearchInput ref={searchRef} />

      <div style={{ marginTop: '30px', padding: '15px', background: '#1a1a1a', borderRadius: '8px' }}>
        <h4>React 19 vs 18 差异：</h4>
        <ul style={{ color: '#aaa', fontSize: '0.9rem' }}>
          <li><b>不再需要 forwardRef</b>：直接在组件参数中解构 <code>ref</code> 即可。</li>
          <li><b>代码更简洁</b>：减少了高阶组件的嵌套层级。</li>
          <li><b>底层原理不变</b>：依然是通过 <code>useImperativeHandle</code> 自定义暴露给 <code>ref.current</code> 的内容。</li>
        </ul>
      </div>
    </div>
  )
}
