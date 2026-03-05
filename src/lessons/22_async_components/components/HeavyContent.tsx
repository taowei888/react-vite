export default function HeavyContent() {
  return (
    <div style={{ padding: '15px', background: '#1a1a1a', border: '1px solid #333', borderRadius: '8px' }}>
      <h4 style={{ color: '#646cff', margin: '0 0 10px 0' }}>✅ 异步组件加载成功</h4>
      <p style={{ margin: 0 }}>我是通过 <code>React.lazy</code> 延迟加载的内容。</p>
    </div>
  )
}
