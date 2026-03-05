import './index.css'

interface CardProps {
  title: string
  children: React.ReactNode
  onConfirm?: () => void
}

export default function Card({ title, children, onConfirm }: CardProps) {
  return (
    <div className="custom-card">
      <header className="custom-card-header">
        <h4>{title}</h4>
        <span style={{ color: '#646cff', fontSize: '0.8rem' }}>Active</span>
      </header>
      <main className="custom-card-body">
        {children}
      </main>
      <footer className="custom-card-footer">
        <button className="btn-cancel">取消</button>
        <button className="btn-confirm" onClick={onConfirm}>确认</button>
      </footer>
    </div>
  )
}
