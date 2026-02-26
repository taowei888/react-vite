import { useSyncExternalStore } from 'react'

/**
 * useSyncExternalStore 核心用法 (精简版)
 * 1. 订阅外部数据源 (浏览器 API、三方状态管理)。
 * 2. 解决状态同步：确保组件与外部系统的数据高度一致。
 * 3. 避免撕裂 (Tearing)：在 React 18 的并发渲染下保证 UI 状态统一。
 */

// --- 示例 1: 订阅浏览器网络状态 (极简版) ---
function useOnlineStatus() {
  // subscribe: 订阅网络状态变化
  const subscribe = (callback: () => void) => {
    window.addEventListener('online', callback)
    window.addEventListener('offline', callback)
    return () => {
      window.removeEventListener('online', callback)
      window.removeEventListener('offline', callback)
    }
  }

  // getSnapshot: 返回当前状态的快照
  const getSnapshot = () => navigator.onLine

  return useSyncExternalStore(subscribe, getSnapshot)
}

// --- 示例 2: 订阅 LocalStorage 并同步 (自定义 Hook) ---
function usePersistentData<T>(key: string, initialValue: T) {
  const subscribe = (onStoreChange: () => void) => {
    // 监听同域下其他标签页的修改
    window.addEventListener('storage', onStoreChange)
    return () => window.removeEventListener('storage', onStoreChange)
  }

  const getSnapshot = () => {
    const rawData = localStorage.getItem(key)
    return rawData ? JSON.parse(rawData) : initialValue
  }

  const dataValue = useSyncExternalStore(subscribe, getSnapshot)

  // 手动更新并通知其他 Hook
  const updateData = (newValue: T) => {
    localStorage.setItem(key, JSON.stringify(newValue))
    // 手动触发一个 StorageEvent 让本页面的其他 Hook 也能感知
    window.dispatchEvent(new StorageEvent('storage'))
  }

  return [dataValue, updateData] as const
}

export default function UseSyncExternalStoreLesson() {
  const isOnline = useOnlineStatus()
  const [userName, setUserName] = usePersistentData('user_name_key', '访客')

  return (
    <div style={{ textAlign: 'left', padding: '20px' }}>
      <h2>useSyncExternalStore 实践演示</h2>

      <section>
        <h4>1. 浏览器网络状态监控</h4>
        <p>当前状态: 
          <span style={{ 
            marginLeft: '10px', 
            padding: '2px 8px', 
            borderRadius: '4px',
            background: isOnline ? '#2ecc71' : '#e74c3c' 
          }}>
            {isOnline ? '🟢 在线' : '🔴 离线'}
          </span>
        </p>
        <small style={{ color: '#888' }}>(试着断开 Wi-Fi 看看效果)</small>
      </section>

      <hr style={{ margin: '20px 0' }} />

      <section>
        <h4>2. 跨标签页 LocalStorage 同步</h4>
        <p>持久化用户名: <b>{userName}</b></p>
        <input 
          type="text" 
          value={userName} 
          onChange={(e) => setUserName(e.target.value)}
          placeholder="输入新名称..."
          style={{ padding: '5px', borderRadius: '4px', border: '1px solid #646cff' }}
        />
        <p style={{ fontSize: '0.8rem', color: '#888', marginTop: '10px' }}>
          💡 <b>提示：</b>打开两个相同的页面标签，修改其中一个，另一个会同步更新！
        </p>
      </section>

      <div style={{ marginTop: '30px', padding: '15px', background: '#1a1a1a', borderRadius: '8px' }}>
        <h4>为什么不用 useEffect + useState？</h4>
        <ul style={{ color: '#aaa', fontSize: '0.9rem' }}>
          <li><b>避免重复逻辑</b>：无需手动在 Effect 里维护 State 的初始化和同步。</li>
          <li><b>高性能</b>：React 会在渲染之前处理快照，减少不必要的重绘。</li>
          <li><b>并发安全</b>：在并发模式下，外部数据源的变化不会导致 UI 呈现不一致的状态（撕裂）。</li>
        </ul>
      </div>
    </div>
  )
}
