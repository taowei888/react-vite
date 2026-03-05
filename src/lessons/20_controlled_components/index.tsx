import { useState, useRef } from 'react'

/**
 * 受控组件 vs 非受控组件 (Controlled vs Uncontrolled)
 * 1. 受控组件：表单数据由 React 的 State 管理。更新数据必须通过 setState。
 * 2. 非受控组件：表单数据由 DOM 自身管理。通过 useRef 访问数据。
 * 3. File Input：由于安全限制，文件输入框必须是非受控的。
 */

export default function ControlledComponentsLesson() {
  // --- 1. 受控组件 (推荐做法) ---
  const [username, setUsername] = useState('')
  const [role, setRole] = useState('user')

  // --- 2. 非受控组件 (操作 DOM) ---
  const bioRef = useRef<HTMLTextAreaElement>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const formData = {
      controlled: { username, role },
      uncontrolled: {
        bio: bioRef.current?.value,
        fileName: fileRef.current?.files?.[0]?.name || '未选择文件'
      }
    }
    console.log('提交的数据：', formData)
    alert('提交成功，请查看控制台输出！')
  }

  return (
    <div style={{ textAlign: 'left', padding: '20px' }}>
      <h2>受控与非受控组件实战</h2>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxWidth: '400px' }}>
        
        {/* 受控组件：Input */}
        <section>
          <label style={{ display: 'block' }}>用户名 (受控):</label>
          <input 
            type="text" 
            value={username} 
            onChange={(e) => setUsername(e.target.value)}
            placeholder="数据存在 State 中"
            style={{ width: '100%', padding: '8px' }}
          />
          <small style={{ color: '#646cff' }}>实时预览: {username}</small>
        </section>

        {/* 受控组件：Select */}
        <section>
          <label style={{ display: 'block' }}>角色 (受控):</label>
          <select value={role} onChange={(e) => setRole(e.target.value)} style={{ width: '100%', padding: '8px' }}>
            <option value="user">普通用户</option>
            <option value="admin">管理员</option>
          </select>
        </section>

        <hr style={{ border: 'none', borderTop: '1px solid #333', width: '100%' }} />

        {/* 非受控组件：TextArea */}
        <section>
          <label style={{ display: 'block' }}>个人简介 (非受控):</label>
          <textarea 
            ref={bioRef}
            defaultValue="这是默认简介"
            placeholder="数据存在 DOM 中，提交时才读取"
            style={{ width: '100%', padding: '8px', minHeight: '60px' }}
          />
        </section>

        {/* 必须是非受控组件：File */}
        <section>
          <label style={{ display: 'block' }}>头像上传 (必须是非受控):</label>
          <input 
            type="file" 
            ref={fileRef}
            style={{ width: '100%' }}
          />
        </section>

        <button type="submit" style={{ padding: '10px', background: '#646cff', color: 'white', border: 'none', borderRadius: '4px' }}>
          提交表单
        </button>
      </form>

      <div style={{ marginTop: '30px', padding: '15px', background: '#1a1a1a', borderRadius: '8px' }}>
        <h4>💡 核心要点：</h4>
        <ul style={{ color: '#aaa', fontSize: '0.9rem' }}>
          <li><b>受控组件</b>：数据与 UI 强绑定，适合需要实时验证、UI 联动的场景。</li>
          <li><b>非受控组件</b>：性能略优（减少重绘），适合逻辑极其简单、或集成非 React 插件的场景。</li>
          <li><b>defaultValue</b>：非受控组件中，使用该属性设置初始值，而不是 <code>value</code>。</li>
          <li><b>File Input</b>：其 <code>value</code> 属性是只读的，React 无法控制，因此必须通过 <code>ref</code> 读取。</li>
        </ul>
      </div>
    </div>
  )
}
