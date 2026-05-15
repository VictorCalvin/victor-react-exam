import { MdNotifications, MdSearch, MdMenu, MdSettings } from 'react-icons/md'
import '../styles/sidebar.css'

export default function Navbar({ title = 'Dashboard' }) {
  const toggleSidebar = () => {
    document.body.classList.toggle('sidebar-open')
  }

  return (
    <nav className="navbar-shell">
      <button className="sidebar-toggle" onClick={toggleSidebar} aria-label="Toggle sidebar">
        <MdMenu size={22} />
      </button>

      <div className="navbar-title">
        <div className="navbar-badge">i</div>
        <span>{title}</span>
      </div>

      <div className="navbar-search">
        <MdSearch size={18} />
        <input placeholder="Search dashboard" />
      </div>

      <div className="navbar-actions">
        <div className="navbar-icon">
          <MdNotifications size={20} />
          <span>5</span>
        </div>
        <MdSettings size={20} className="navbar-icon" />
      </div>
    </nav>
  )
}
