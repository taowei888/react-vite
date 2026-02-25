import { useReducer } from 'react'

/**
 * useReducer 核心用法 (精简版)
 * 1. 集中式管理复杂状态逻辑。
 * 2. 强规范性：通过 Action 类型驱动状态变更。
 * 3. 性能与安全性：遵循不可变更新原则 (Immutable Updates)。
 */

// 1. 定义数据结构
interface Product {
  id: number
  title: string
  price: number
  quantity: number
}

// 2. 定义 Action 类型 (Union Types 增强类型安全)
type Action =
  | { type: 'INCREMENT'; id: number }
  | { type: 'DECREMENT'; id: number }
  | { type: 'REMOVE'; id: number }
  | { type: 'RESET' }

// 3. 初始状态
const initialProducts: Product[] = [
  { id: 1, title: '智能手机', price: 2999, quantity: 1 },
  { id: 2, title: '降噪耳机', price: 1299, quantity: 1 },
  { id: 3, title: '机械键盘', price: 599, quantity: 1 },
]

// 4. Reducer 纯函数 (核心：不可变更新)
function cartReducer(state: Product[], action: Action): Product[] {
  switch (action.type) {
    case 'INCREMENT':
      // 【避坑指南】不要直接修改 item.quantity++，必须返回新对象副本
      return state.map(item =>
        item.id === action.id ? { ...item, quantity: item.quantity + 1 } : item
      )
    case 'DECREMENT':
      return state.map(item =>
        item.id === action.id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    case 'REMOVE':
      return state.filter(item => item.id !== action.id)
    case 'RESET':
      return initialProducts
    default:
      return state
  }
}

export default function UseReducerLesson() {
  // 使用 useReducer 管理复杂数组状态
  const [cartState, dispatch] = useReducer(cartReducer, initialProducts)

  // 计算总价 (计算属性)
  const totalPrice = cartState.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <div style={{ padding: '20px', textAlign: 'left' }}>
      <h2>useReducer 购物清单演示</h2>
      
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
        <thead>
          <tr style={{ borderBottom: '1px solid #333' }}>
            <th>商品名称</th>
            <th>单价</th>
            <th>数量</th>
            <th>小计</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          {cartState.map(product => (
            <tr key={product.id} style={{ borderBottom: '1px solid #222' }}>
              <td style={{ padding: '10px 0' }}>{product.title}</td>
              <td>¥{product.price}</td>
              <td>
                <button onClick={() => dispatch({ type: 'DECREMENT', id: product.id })}>-</button>
                <span style={{ margin: '0 10px' }}>{product.quantity}</span>
                <button onClick={() => dispatch({ type: 'INCREMENT', id: product.id })}>+</button>
              </td>
              <td>¥{product.price * product.quantity}</td>
              <td>
                <button 
                  onClick={() => dispatch({ type: 'REMOVE', id: product.id })}
                  style={{ color: '#ff4757', background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  删除
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button onClick={() => dispatch({ type: 'RESET' })}>重置清单</button>
        <h3 style={{ color: '#646cff' }}>总计金额: ¥{totalPrice}</h3>
      </div>

      <div style={{ marginTop: '30px', color: '#888', fontSize: '0.9rem' }}>
        <p>💡 <b>为什么选择 useReducer？</b></p>
        <ul>
          <li><b>逻辑集中</b>：所有的状态变更逻辑都在 <code>cartReducer</code> 内部，清晰可预测。</li>
          <li><b>代码健壮</b>：结合 TS 的 Action 类型，编译器能确保你不会发送未定义的动作。</li>
          <li><b>性能友好</b>：组件只需向下传递 <code>dispatch</code>，无需传递复杂的处理函数。</li>
        </ul>
      </div>
    </div>
  )
}
