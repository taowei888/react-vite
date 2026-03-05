import React, { useEffect, useState } from 'react'

/**
 * 高阶组件 (Higher-Order Components - HOC)
 * 1. 定义：接收一个组件并返回一个新组件的函数。
 * 2. 目的：逻辑复用（如：权限控制、日志打点、数据注入）。
 * 3. 命名规范：以 `with` 开头（如 `withAnalytics`）。
 */

// --- 模拟埋点服务 ---
const tracker = {
  log: (event: string, data?: any) => {
    console.log(`[Analytics] ${event}`, data || '')
  }
}

// --- 1. 高阶组件：权限守护 (withRoleGuard) ---
type UserRole = 'guest' | 'admin'

function withRoleGuard<P extends object>(
  WrappedComponent: React.ComponentType<P>, 
  allowedRole: UserRole
) {
  // 当前模拟的登录角色
  const currentRole: UserRole = 'admin' 

  return (props: P) => {
    if (currentRole !== allowedRole) {
      return <div style={{ color: 'red' }}>⚠️ 权限不足，无法访问该模块。</div>
    }
    return <WrappedComponent {...props} />
  }
}

// --- 2. 高阶组件：打点统计 (withAnalytics) ---
function withAnalytics<P extends object>(
  WrappedComponent: React.ComponentType<P>,
  componentName: string
) {
  return (props: P) => {
    useEffect(() => {
      tracker.log(`${componentName}_MOUNTED`)
      return () => tracker.log(`${componentName}_UNMOUNTED`)
    }, [])

    const trackClick = (actionName: string) => {
      tracker.log(`${componentName}_CLICKED`, { action: actionName })
    }

    // 将打点方法作为额外 Prop 注入 (注意：实际开发中通常通过 Context 或特殊约定)
    return <WrappedComponent {...props} trackClick={trackClick} />
  }
}

// --- 3. 业务组件 ---
const SecretDashboard = ({ trackClick }: { trackClick?: (name: string) => void }) => {
  return (
    <div style={{ background: '#1a1a1a', padding: '15px', borderRadius: '8px' }}>
      <h4>机密控制台</h4>
      <p>只有管理员可见。</p>
      <button onClick={() => trackClick?.('DELETE_DATABASE')}>
        执行高危操作
      </button>
    </div>
  )
}

// --- 4. 组合应用 HOC ---
// 先包裹权限，再包裹打点 (或者顺序反过来，根据逻辑需求)
const EnhancedDashboard = withRoleGuard(
  withAnalytics(SecretDashboard, 'AdminPanel'),
  'admin'
)

export default function HigherOrderComponentsLesson() {
  const [show, setShow] = useState(true)

  return (
    <div style={{ textAlign: 'left', padding: '20px' }}>
      <h2>高阶组件 (HOC) 逻辑复用演示</h2>
      <p style={{ color: '#888' }}>通过包装组件来横向扩展功能。</p>

      <button onClick={() => setShow(!show)} style={{ marginBottom: '20px' }}>
        {show ? '卸载面板' : '挂载面板'}
      </button>

      {show && <EnhancedDashboard />}

      <div style={{ marginTop: '40px', padding: '15px', background: '#333', borderRadius: '8px' }}>
        <h4>💡 HOC vs Hooks：</h4>
        <ul style={{ color: '#ccc', fontSize: '0.9rem' }}>
          <li><b>Hooks</b>：现代 React 的首选，逻辑复用更扁平、直观。</li>
          <li><b>HOC</b>：适合于<b>组件组合</b>、<b>劫持渲染</b>、或在类组件中复用逻辑。</li>
          <li><b>注意</b>：不要在 <code>render</code> 方法（即组件函数体内部）中定义 HOC，这会导致组件每次都重新挂载。</li>
        </ul>
      </div>
    </div>
  )
}
