import { useImmer } from 'use-immer'

/**
 * useImmer 核心用法 (精简版)
 * 1. 像操作可变对象一样更新状态，由 Immer 自动处理不可变性。
 * 2. 极大简化深层嵌套对象的更新逻辑。
 * 3. 完美兼容数组操作（可以使用 push, splice 等）。
 */

interface Device {
  id: string
  name: string
  status: 'on' | 'off'
  settings: {
    brightness?: number
    volume?: number
  }
}

interface SmartHome {
  roomName: string
  devices: Device[]
}

export default function UseImmerLesson() {
  // 使用 useImmer 管理复杂的嵌套对象
  const [home, updateHome] = useImmer<SmartHome>({
    roomName: '客厅',
    devices: [
      { id: '1', name: '智能灯', status: 'off', settings: { brightness: 80 } },
      { id: '2', name: '音响', status: 'off', settings: { volume: 50 } },
    ]
  })

  // 1. 更新深层嵌套属性：无需像 useState 那样写多层解构 (...prev)
  const toggleDevice = (id: string) => {
    updateHome(draft => {
      const device = draft.devices.find(d => d.id === id)
      if (device) {
        // 直接修改 draft 的属性，Immer 会确保产生新的不可变状态
        device.status = device.status === 'on' ? 'off' : 'on'
      }
    })
  }

  // 2. 数组操作：可以直接使用 push, splice 等原生方法
  const addLightStrip = () => {
    updateHome(draft => {
      draft.devices.push({
        id: Date.now().toString(),
        name: '灯带',
        status: 'on',
        settings: { brightness: 100 }
      })
    })
  }

  // 3. 修改深层设置
  const adjustVolume = (newVolume: number) => {
    updateHome(draft => {
      const speaker = draft.devices.find(d => d.name === '音响')
      if (speaker && speaker.settings.volume !== undefined) {
        speaker.settings.volume = newVolume
      }
    })
  }

  return (
    <div style={{ textAlign: 'left', padding: '20px' }}>
      <h1>useImmer 智能家居控制面板</h1>
      <p>当前房间: <b>{home.roomName}</b></p>

      <section>
        <h3>设备列表</h3>
        <div style={{ display: 'grid', gap: '10px' }}>
          {home.devices.map(device => (
            <div key={device.id} style={{ border: '1px solid #444', padding: '10px', borderRadius: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>{device.name}</span>
                <button onClick={() => toggleDevice(device.id)}>
                  {device.status === 'on' ? '关闭' : '开启'}
                </button>
              </div>
              {device.settings.volume !== undefined && (
                <div style={{ marginTop: '5px' }}>
                  音量: {device.settings.volume}
                  <input 
                    type="range" 
                    value={device.settings.volume} 
                    onChange={(e) => adjustVolume(Number(e.target.value))} 
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <section style={{ marginTop: '20px' }}>
        <button onClick={addLightStrip}>添加新设备 (灯带)</button>
        <button onClick={() => updateHome(draft => { draft.roomName = '卧室' })} style={{ marginLeft: '10px' }}>
          重命名房间
        </button>
      </section>

      <div style={{ marginTop: '30px', color: '#888', fontSize: '0.9rem' }}>
        <p>💡 <b>为什么用 useImmer？</b></p>
        <ul>
          <li><b>代码更短</b>：省去了大量的 <code>...state</code> 展开操作。</li>
          <li><b>逻辑直观</b>：符合修改可变对象的直觉，但底层依然遵循不可变性。</li>
          <li><b>减少 Bug</b>：避免了在解构深层对象时手抖漏掉某些层级。</li>
        </ul>
      </div>
    </div>
  )
}
