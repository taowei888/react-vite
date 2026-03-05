export function Skeleton() {
  return (
    <div style={{
      width: '100%',
      maxWidth: '400px',
      padding: '20px',
      border: '1px solid #333',
      borderRadius: '8px',
      background: '#1a1a1a'
    }}>
      <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
        <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#333', animation: 'pulse 1.5s infinite' }} />
        <div style={{ flex: 1 }}>
          <div style={{ width: '60%', height: '15px', background: '#333', marginBottom: '10px', animation: 'pulse 1.5s infinite' }} />
          <div style={{ width: '40%', height: '10px', background: '#333', animation: 'pulse 1.5s infinite' }} />
        </div>
      </div>
      <div style={{ marginTop: '20px', width: '100%', height: '40px', background: '#333', animation: 'pulse 1.5s infinite' }} />
      
      <style>{`
        @keyframes pulse {
          0% { opacity: 0.5; }
          50% { opacity: 1; }
          100% { opacity: 0.5; }
        }
      `}</style>
    </div>
  )
}
