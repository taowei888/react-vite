import { useState } from 'react'
import { createPortal } from 'react-dom'
import './index.css'

/**
 * createPortal 核心用法 (精简版)
 * 1. 作用：将子节点渲染到父组件 DOM 层次结构之外的 DOM 节点。
 * 2. 场景：弹窗 (Modal)、提示 (Toast)、下拉菜单 (Dropdown) 等。
 * 3. 优势：避开父组件的 overflow: hidden 或 transform 样式限制。
 */

// 1. 弹窗组件：利用 createPortal 挂载到 body
function CustomModal({ isOpen, onClose, title, children }: { 
  isOpen: boolean; 
  onClose: () => void; 
  title: string; 
  children: React.ReactNode 
}) {
  if (!isOpen) return null

  // 【核心】将内容传送到 document.body 之下
  return createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <header className="modal-header">
          <h3>{title}</h3>
        </header>
        <div className="modal-body">
          {children}
        </div>
        <footer className="modal-footer">
          <button className="btn-close" onClick={onClose}>取消</button>
          <button className="btn-confirm" onClick={onClose}>确定</button>
        </footer>
      </div>
    </div>,
    document.body // 目标 DOM 节点
  )
}

// 2. 演示组件
export default function PortalsLesson() {
  const [showModal, setShowModal] = useState(false)

  return (
    <div style={{ 
      padding: '20px', 
      textAlign: 'left',
      // 模拟一个会对绝对定位产生限制的容器
      transform: 'scale(1)', 
      overflow: 'hidden',
      height: '200px',
      border: '2px dashed #444',
      position: 'relative'
    }}>
      <h2>createPortal 传送门演示</h2>
      <p style={{ color: '#888' }}>这个父容器设置了 <code>transform</code> 和 <code>overflow: hidden</code>。</p>
      
      <button onClick={() => setShowModal(true)}>
        打开全局弹窗
      </button>

      {/* 虽然写在这里，但渲染时会“飞”到 body 下面 */}
      <CustomModal 
        isOpen={showModal} 
        onClose={() => setShowModal(false)}
        title="传送门提醒"
      >
        <p>看到我了吗？我并没有被父容器的 <code>overflow: hidden</code> 截断，因为我已经被传送到 <code>body</code> 下了！</p>
      </CustomModal>

      <div style={{ marginTop: '30px', padding: '15px', background: '#1a1a1a', borderRadius: '8px' }}>
        <h4>💡 为什么必须用它？</h4>
        <ul style={{ color: '#aaa', fontSize: '0.9rem' }}>
          <li><b>层级隔离</b>：弹窗通常需要最高的 <code>z-index</code>，直接在深层嵌套组件中渲染很难控制。</li>
          <li><b>样式逃逸</b>：CSS 中的 <code>transform</code> 会创建一个新的层叠上下文，导致内部 <code>fixed</code> 元素失效。<code>createPortal</code> 彻底解决了这个问题。</li>
          <li><b>事件冒泡</b>：虽然 DOM 结构变了，但 React 事件依然会沿着组件树向上冒泡到父组件。</li>
        </ul>
      </div>
    </div>
  )
}
