import { createContext, useContext, useState } from 'react'

/**
 * useContext 核心用法 (React 19 精简版)
 * 1. 跨层级通信：无需逐层传递 Props (Prop Drilling)，直接在子组件中消费数据。
 * 2. React 19 新特性：可以直接使用 <Context value={...}> 代替 <Context.Provider value={...}>。
 * 3. 响应式更新：当 Context 的 value 改变时，所有使用该 Context 的组件都会自动重新渲染。
 */

// 1. 定义上下文的数据类型
interface AuthState {
  userName: string
  isLoggedIn: boolean
  login: (name: string) => void
  logout: () => void
}

// 2. 创建上下文 (提供一个默认值或占位符)
const AuthContext = createContext<AuthState | null>(null)

// --- 子组件 (深度嵌套的消费端) ---
function UserDashboard() {
  // 3. 使用 useContext 获取数据
  const auth = useContext(AuthContext)

  if (!auth) return <p>Context 加载失败</p>

  return (
    <div style={{ padding: '10px', border: '1px dashed #646cff', marginTop: '10px' }}>
      <h4>子组件：用户仪表盘</h4>
      {auth.isLoggedIn ? (
        <>
          <p>欢迎回来，<b>{auth.userName}</b>！</p>
          <button onClick={auth.logout}>退出登录</button>
        </>
      ) : (
        <button onClick={() => auth.login('React 19 探索者')}>立即登录</button>
      )}
    </div>
  )
}

// --- 父组件 (作为 Provider 提供数据) ---
export default function UseContextLesson() {
  const [user, setUser] = useState({ name: '', active: false })

  const login = (name: string) => setUser({ name, active: true })
  const logout = () => setUser({ name: '', active: false })

  // 4. [React 19 特性] 直接使用 AuthContext 标签，传递 value
  return (
    <div style={{ textAlign: 'left', padding: '20px' }}>
      <h2>useContext 跨组件通信 (React 19)</h2>
      <p style={{ color: '#888' }}>当前登录状态: {user.active ? '已登录' : '未登录'}</p>

      <AuthContext value={{
        userName: user.name,
        isLoggedIn: user.active,
        login,
        logout
      }}>
        <div style={{ background: '#1a1a1a', padding: '15px', borderRadius: '8px' }}>
          <h3>中间容器</h3>
          <p>我没有接收任何登录相关的 Props，但我包裹了仪表盘组件。</p>
          <UserDashboard />
        </div>
      </AuthContext>

      <div style={{ marginTop: '30px', padding: '15px', background: '#333', borderRadius: '8px' }}>
        <h4>React 19 最佳实践：</h4>
        <ul style={{ color: '#ccc', fontSize: '0.9rem' }}>
          <li><b>简化 Provider</b>：不再需要 <code>.Provider</code> 后缀，直接用 <code>AuthContext</code>。</li>
          <li><b>类型安全</b>：建议将 Context 初始化为 <code>null</code>，在使用时进行非空检查。</li>
          <li><b>避免滥用</b>：Context 适合全局配置、用户信息、主题等低频更新的数据。频繁变动的大型数据建议结合 <code>useReducer</code> 或外部库。</li>
        </ul>
      </div>
    </div>
  )
}
