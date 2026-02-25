import { useState } from 'react'

/**
 * useState 核心用法 (精简版)
 * 1. 基础类型与函数式更新
 * 2. 对象/数组的不可变更新
 * 3. 异步更新的闭包陷阱演示
 */

export default function UseStateLesson() {
  // 1. 基础状态 (语义化命名)
  const [visitorName, setVisitorName] = useState('访客')
  const [clickCount, setClickCount] = useState(0)

  // 2. 对象状态 (必须产生新对象)
  const [taskInfo, setTaskInfo] = useState({ id: 1, title: '学习 React', status: '进行中' })

  // 3. 数组状态 (使用非破坏性方法)
  const [skillList, setSkillList] = useState(['JS', 'TS'])

  // 逻辑：处理点击 (演示异步/批处理)
  const handleTripleAdd = () => {
    // 异步陷阱：以下写法最终只加 1
    // setClickCount(clickCount + 1)
    
    // 正确：函数式更新确保基于最新值
    setClickCount(prev => prev + 1)
    setClickCount(prev => prev + 1)
    setClickCount(prev => prev + 1)
  }

  return (
    <div style={{ padding: '20px' }}>
      <h2>useState 精简演示</h2>

      <section>
        <p>名称: {visitorName} | 计数: {clickCount}</p>
        <button onClick={() => setVisitorName('React 开发者')}>改名</button>
        <button onClick={handleTripleAdd}>连加 3 次</button>
      </section>

      <section style={{ marginTop: '20px' }}>
        <h4>对象更新 (Title 改为: 掌握 Hooks)</h4>
        <p>任务: {taskInfo.title} ({taskInfo.status})</p>
        <button onClick={() => setTaskInfo({ ...taskInfo, title: '掌握 Hooks' })}>
          更新任务
        </button>
      </section>

      <section style={{ marginTop: '20px' }}>
        <h4>数组更新 (添加 Vite)</h4>
        <p>技能: {skillList.join(', ')}</p>
        <button onClick={() => setSkillList([...skillList, 'Vite'])}>
          添加技能
        </button>
        <button onClick={() => setSkillList(skillList.filter(s => s !== 'JS'))}>
          移除 JS
        </button>
      </section>
    </div>
  )
}
