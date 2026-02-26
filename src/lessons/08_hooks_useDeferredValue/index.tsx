import { useState, useDeferredValue } from 'react'
import mockjs from 'mockjs'

/**
 * useDeferredValue 核心用法 (精简版)
 * 1. 延迟更新某个值：将特定状态的更新标记为低优先级。
 * 2. 区分主渲染与后台渲染：输入框立即响应，重度列表后台慢慢排队。
 * 3. 自动根据设备性能调整：不设固定时间，比防抖更智能。
 */

interface HeavyItem {
  id: number
  name: string
  score: number
}

// 预生成 5000 条重度数据
const heavyData: HeavyItem[] = mockjs.mock({
  'list|5000': [{
    'id|+1': 1,
    'name': '@cname',
    'score': '@integer(60, 100)'
  }]
}).list

export default function UseDeferredValueLesson() {
  const [keyword, setKeyword] = useState('')
  
  // [关键点] 获取延迟值：keyword 变化时，deferredKeyword 会稍后才跟进更新
  const deferredKeyword = useDeferredValue(keyword)
  
  // 判断当前是否处于“滞后”状态 (用于视觉反馈)
  const isStale = keyword !== deferredKeyword

  // 根据延迟值进行耗时的过滤计算
  const filteredList = heavyData.filter(item => 
    item.name.includes(deferredKeyword)
  )

  return (
    <div style={{ padding: '20px', textAlign: 'left' }}>
      <h2>useDeferredValue 智能延迟演示</h2>
      
      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="输入姓名搜索 (试试极速打字...)"
          style={{ padding: '10px', width: '300px', border: '1px solid #646cff' }}
        />
        {isStale && <span style={{ marginLeft: '10px', color: '#646cff' }}>正在努力追赶输入...</span>}
      </div>

      <div style={{ 
        height: '400px', 
        overflowY: 'auto', 
        border: '1px solid #333', 
        // 滞后时降低透明度，是该 Hook 的标准 UX 做法
        opacity: isStale ? 0.3 : 1,
        transition: 'opacity 0.2s'
      }}>
        <ul style={{ listStyle: 'none', padding: '10px' }}>
          {filteredList.map(item => (
            <li key={item.id} style={{ padding: '8px 0', borderBottom: '1px solid #222' }}>
              【{item.id}】{item.name} - 积分: {item.score}
            </li>
          ))}
        </ul>
      </div>

      <div style={{ marginTop: '20px', color: '#888', fontSize: '0.9rem' }}>
        <p>💡 <b>useDeferredValue vs useTransition：</b></p>
        <ul style={{ color: '#aaa' }}>
          <li><b>useTransition</b>：手动包装 **更新动作** (setXX)。</li>
          <li><b>useDeferredValue</b>：包装 **结果值** 本身。当你只拿得到一个 prop 值却管不了它的 set 函数时，这非常有用。</li>
        </ul>
      </div>
    </div>
  )
}
