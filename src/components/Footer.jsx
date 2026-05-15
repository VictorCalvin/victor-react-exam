export default function Footer() {
  return (
    <footer style={{
      padding: '20px 30px',
      borderTop: '1px solid #e8e8e8',
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: 13,
      color: '#888',
      background: '#fff'
    }}>
      <div style={{ display: 'flex', gap: 20 }}>
        <a href="#">Home</a>
        <a href="#">Company</a>
        <a href="#">Portfolio</a>
        <a href="#">Blog</a>
      </div>
      <div>
        © Creative Tim, made with love for a better web
      </div>
    </footer>
  )
}