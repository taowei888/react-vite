import Card from './components/Card'
import { showMessage } from './components/Message'

/**
 * 认识组件 (Understanding Components)
 * 1. 局部组件：在页面中通过 JSX 直接引用的块。
 * 2. 全局/命令式组件：通过 API 调用在特定时机挂载到 DOM 的组件。
 * 3. 组件化思维：如果一个 UI 块经常出现或者是一个独立的块，就应该封装成组件。
 */

export default function UseComponentLesson() {
  const handleCardConfirm = (title: string) => {
    showMessage(`你点击了 [${title}] 的确认按钮`)
  }

  return (
    <div style={{ textAlign: 'left', padding: '20px' }}>
      <h2>React 组件化开发实战</h2>
      <p style={{ color: '#888' }}>演示局部组件封装与命令式全局提示</p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        {/* 使用局部组件 Card */}
        <Card 
          title="课程学习" 
          onConfirm={() => handleCardConfirm('课程学习')}
        >
          这里是卡片的内容区域，可以放置任意的 JSX。
        </Card>

        <Card 
          title="实验记录" 
          onConfirm={() => handleCardConfirm('实验记录')}
        >
          <ul style={{ paddingLeft: '20px' }}>
            <li>useState 练习</li>
            <li>useEffect 练习</li>
          </ul>
        </Card>
      </div>

      <div style={{ marginTop: '40px', padding: '15px', background: '#1a1a1a', borderRadius: '8px' }}>
        <h4>💡 核心概念：</h4>
        <ul style={{ color: '#aaa', fontSize: '0.9rem' }}>
          <li><b>局部组件</b>：通过 <code>import</code> 引入，在 JSX 中作为标签使用。</li>
          <li><b>命令式调用</b>：像 <code>showMessage()</code> 这样通过函数直接触发 UI，适合消息通知、弹窗等。</li>
          <li><b>声明扩充</b>：在 TS 中，如果要在 <code>window</code> 上挂载属性，需要使用 <code>declare global</code>。</li>
        </ul>
      </div>
    </div>
  )
}
