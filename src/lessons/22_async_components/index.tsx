import { Suspense, lazy } from 'react'
import { Skeleton } from './components/Skeleton'
import { UserProfile } from './components/UserProfile'

/**
 * 异步组件与 Suspense (React 19 版)
 * 1. React.lazy: 用于按需加载组件，实现代码分割。
 * 2. Suspense: 处理异步逻辑的统一占位符机制。
 * 3. use API: React 19 新特性，在渲染时直接解构 Promise 数据。
 */

// 1. 使用 lazy 加载重度组件
const LazyHeavyContent = lazy(() => import('./components/HeavyContent'))

export default function AsyncComponentsLesson() {
  return (
    <div style={{ textAlign: 'left', padding: '20px' }}>
      <h2>异步组件与 Suspense 实战</h2>
      <p style={{ color: '#888' }}>演示 React 19 的 <code>use</code> API 与 <code>lazy</code> 加载。</p>

      <section style={{ marginBottom: '30px' }}>
        <h3>1. 异步数据获取 (Suspense + use API)</h3>
        {/* 当 UserProfile 内部的 use(promise) 尚未 resolve 时，显示 fallback */}
        <Suspense fallback={<Skeleton />}>
          <UserProfile />
        </Suspense>
      </section>

      <hr style={{ margin: '20px 0', borderColor: '#333' }} />

      <section>
        <h3>2. 异步组件加载 (React.lazy)</h3>
        <Suspense fallback={<div style={{ color: '#646cff' }}>组件加载中...</div>}>
          <LazyHeavyContent />
        </Suspense>
      </section>

      <div style={{ marginTop: '40px', padding: '15px', background: '#1a1a1a', borderRadius: '8px' }}>
        <h4>💡 核心进阶点：</h4>
        <ul style={{ color: '#aaa', fontSize: '0.9rem' }}>
          <li><b>代码分割</b>：<code>React.lazy</code> 会告诉打包工具将该组件拆分为独立的 JS 文件，仅在渲染时下载。</li>
          <li><b>统一反馈</b>：<code>Suspense</code> 可以包裹多个异步组件，统一管理它们的加载状态。</li>
          <li><b>React 19 use()</b>：它是唯一可以在循环和条件判断之外（甚至在 render 逻辑中）直接等待 Promise 的方法。</li>
        </ul>
      </div>
    </div>
  )
}
