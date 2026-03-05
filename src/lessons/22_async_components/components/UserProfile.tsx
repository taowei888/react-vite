import { use } from 'react'

interface UserData {
  user: {
    name: string
    role: string
    bio: string
    avatar: string
  }
}

// 模拟异步请求逻辑
const fetchUserData = async () => {
  // 故意延迟 2 秒以观察 Suspense 效果
  await new Promise(resolve => setTimeout(resolve, 2000))
  const response = await fetch('/user-data.json')
  return response.json() as Promise<UserData>
}

// 在顶层定义 Promise，或在父组件中使用 useMemo 传递
const userPromise = fetchUserData()

export function UserProfile() {
  // 【React 19 新 API】直接解构异步数据
  // 如果 Promise 尚未完成，该组件会“暂停”渲染，触发最近的 Suspense fallback
  const data = use(userPromise)

  return (
    <div style={{
      width: '100%',
      maxWidth: '400px',
      padding: '20px',
      border: '1px solid #646cff',
      borderRadius: '8px',
      background: '#1a1a1a'
    }}>
      <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
        <img src={data.user.avatar} alt={data.user.name} style={{ width: '50px', height: '50px', borderRadius: '50%' }} />
        <div>
          <h4 style={{ margin: 0, color: '#fff' }}>{data.user.name}</h4>
          <p style={{ margin: 0, fontSize: '0.8rem', color: '#888' }}>{data.user.role}</p>
        </div>
      </div>
      <p style={{ marginTop: '15px', fontSize: '0.9rem', color: '#ccc' }}>{data.user.bio}</p>
    </div>
  )
}
