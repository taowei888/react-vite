import React, { useState, useMemo, memo } from 'react'

/**
 * useMemo & React.memo 核心用法 (精简版)
 * 1. useMemo: 缓存计算结果。仅在依赖项改变时重新计算，类似于 Vue 的 computed。
 * 2. React.memo: 缓存组件渲染。仅在 Props 改变时重新渲染组件。
 * 3. 目的：减少复杂计算的开销，避免子组件无意义的重绘。
 */

// 1. 定义商品类型
interface Product {
  id: number
  name: string
  price: number
}

// 2. 子组件：使用 React.memo 包裹
// 只有当 props.products 改变时，这个组件才会重新渲染
const ProductList = memo(({ products }: { products: Product[] }) => {
  console.log('📦 [Child] ProductList 渲染了')
  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {products.map(p => (
        <li key={p.id} style={{ padding: '5px 0', borderBottom: '1px solid #333' }}>
          {p.name} - ¥{p.price}
        </li>
      ))}
    </ul>
  )
})

// 3. 父组件
export default function UseMemoLesson() {
  const [keyword, setKeyword] = useState('')
  const [cartItems, setCartItems] = useState<Product[]>([
    { id: 1, name: '极客键盘', price: 599 },
    { id: 2, name: '无线鼠标', price: 199 },
    { id: 3, name: '电竞显示器', price: 2499 },
  ])

  // 【核心】使用 useMemo 缓存计算结果
  // 只有当 cartItems 改变时才会重新计算总价
  // 即使 keyword 频繁变动触发父组件重新渲染，这里的 reduce 逻辑也不会重复执行
  const totalPrice = useMemo(() => {
    console.log('💰 [Compute] 正在计算总价...')
    return cartItems.reduce((acc, item) => acc + item.price, 0)
  }, [cartItems])

  const addRandomItem = () => {
    const newItem = { id: Date.now(), name: '新配件', price: Math.floor(Math.random() * 100) }
    setCartItems(prev => [...prev, newItem])
  }

  return (
    <div style={{ textAlign: 'left', padding: '20px' }}>
      <h2>useMemo & React.memo 性能优化</h2>
      
      <div style={{ marginBottom: '20px' }}>
        <label>搜索(触发父组件渲染): </label>
        <input 
          type="text" 
          value={keyword} 
          onChange={(e) => setKeyword(e.target.value)} 
          placeholder="随便输入点什么..."
          style={{ padding: '5px' }}
        />
      </div>

      <div style={{ background: '#1a1a1a', padding: '15px', borderRadius: '8px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3>购物车清单</h3>
          <button onClick={addRandomItem}>随机添加商品</button>
        </div>
        
        {/* 只有 cartItems 变化时，ProductList 才会重绘 */}
        <ProductList products={cartItems} />
        
        <h4 style={{ color: '#646cff', textAlign: 'right' }}>
          总计金额: ¥{totalPrice}
        </h4>
      </div>

      <div style={{ marginTop: '30px', padding: '15px', background: '#333', borderRadius: '8px' }}>
        <h4>💡 实验指南 (观察控制台)：</h4>
        <ul style={{ color: '#ccc', fontSize: '0.9rem' }}>
          <li><b>测试 1</b>：在搜索框打字。你会发现控制台没有任何输出。这意味着 <code>ProductList</code> 没重绘，总价也没重新计算。</li>
          <li><b>测试 2</b>：点击“随机添加商品”。你会看到控制台打印了“计算总价”和“组件渲染”。</li>
          <li><b>结论</b>：通过缓存，我们成功避免了无关状态（keyword）对昂贵逻辑的影响。</li>
        </ul>
      </div>
    </div>
  )
}
