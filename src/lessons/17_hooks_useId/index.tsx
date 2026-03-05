import { useId } from 'react'

/**
 * useId 核心用法 (精简版)
 * 1. 生成唯一标识符：自动生成组件内唯一的、稳定的字符串 ID。
 * 2. 解决 SSR 冲突：确保服务端与客户端生成的 ID 完全一致，避免 Hydration 错误。
 * 3. 无障碍增强：方便地将 Label 与 Input、或描述文本与元素关联。
 */

function LabeledInput({ label, helpText }: { label: string; helpText?: string }) {
  // 【核心】生成一个基础 ID
  const baseId = useId()
  
  // 最佳实践：通过后缀派生多个关联 ID
  const inputId = `${baseId}-input`
  const descriptionId = `${baseId}-description`

  return (
    <div style={{ marginBottom: '15px' }}>
      <label htmlFor={inputId} style={{ display: 'block', fontWeight: 'bold' }}>
        {label}
      </label>
      
      <input 
        id={inputId} 
        type="text" 
        aria-describedby={helpText ? descriptionId : undefined}
        style={{ padding: '8px', width: '250px', marginTop: '5px' }}
      />

      {helpText && (
        <p id={descriptionId} style={{ fontSize: '0.8rem', color: '#888', margin: '5px 0 0' }}>
          💡 提示: {helpText}
        </p>
      )}
    </div>
  )
}

export default function UseIdLesson() {
  return (
    <div style={{ textAlign: 'left', padding: '20px' }}>
      <h2>useId 唯一标识符演示</h2>
      <p style={{ color: '#aaa' }}>该 Hook 生成的 ID 在组件重新渲染时保持不变，且在 SSR 下也是一致的。</p>

      <div style={{ background: '#1a1a1a', padding: '20px', borderRadius: '8px' }}>
        {/* 同一组件多次调用，生成的 ID 是递增且唯一的 */}
        <LabeledInput label="账号" helpText="请输入 6-12 位英文字母" />
        <LabeledInput label="密码" helpText="必须包含特殊字符" />
        <LabeledInput label="昵称" />
      </div>

      <div style={{ marginTop: '30px', padding: '15px', background: '#333', borderRadius: '8px' }}>
        <h4>💡 关键要点：</h4>
        <ul style={{ color: '#ccc', fontSize: '0.9rem' }}>
          <li><b>不要作为 Key</b>：ID 应该是稳定的，而 <code>key</code> 应该反映数据的唯一性。</li>
          <li><b>派生技巧</b>：只需调用一次 <code>useId</code>，通过后缀扩展出多个关联 ID。</li>
          <li><b>HTML 结构</b>：生成的 ID 通常包含冒号（如 <code>:r0:</code>），这是合法的 HTML ID 格式。</li>
        </ul>
      </div>
    </div>
  )
}
