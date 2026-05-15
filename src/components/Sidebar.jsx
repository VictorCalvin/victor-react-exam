import { NavLink } from 'react-router-dom'
import { useEffect, useState } from 'react'
import {
  MdDashboard, MdWidgets, MdTableChart, MdMap,
  MdBarChart, MdCalendarToday, MdPages, MdPerson,
  MdLock, MdAppRegistration, MdKeyboardArrowDown,
  MdDescription
} from 'react-icons/md'
import '../styles/sidebar.css'

export default function Sidebar() {
  const [pagesOpen, setPagesOpen] = useState(false)

  useEffect(() => {
    return () => {
      document.body.classList.remove('sidebar-open')
    }
  }, [])

  const closeSidebar = () => {
    document.body.classList.remove('sidebar-open')
  }

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <MdWidgets />
        CREATIVE TIM
      </div>

      <div className="sidebar-user">
        <img src="https://i.pravatar.cc/40?img=47" alt="user" />
        <span>Tania Andrew</span>
        <MdKeyboardArrowDown />
      </div>

      <ul className="sidebar-nav">
        <li>
          <NavLink to="/dashboard" onClick={closeSidebar}>
            <MdDashboard /> Dashboard
          </NavLink>
        </li>
        <li>
          <div className="nav-item" onClick={() => setPagesOpen(!pagesOpen)}>
            <MdWidgets /> Components
            <MdKeyboardArrowDown className={pagesOpen ? 'rotate' : ''} />
          </div>
        </li>
        <li>
          <div className="nav-item">
            <MdDescription /> Forms
          </div>
        </li>
        <li>
          <div className="nav-item">
            <MdTableChart /> Tables
          </div>
        </li>
        <li>
          <div className="nav-item">
            <MdMap /> Maps
          </div>
        </li>
        <li>
          <NavLink to="/dashboard" onClick={closeSidebar}>
            <MdBarChart /> Charts
          </NavLink>
        </li>
        <li>
          <NavLink to="/dashboard" onClick={closeSidebar}>
            <MdCalendarToday /> Calendar
          </NavLink>
        </li>
        <li>
          <div className="nav-item" onClick={() => setPagesOpen(!pagesOpen)}>
            <MdPages /> Pages
            <MdKeyboardArrowDown className={pagesOpen ? 'rotate' : ''} />
          </div>
          {pagesOpen && (
            <ul className="sub-nav">
              <li><NavLink to="/profile" onClick={closeSidebar}><MdPerson /> User Page</NavLink></li>
              <li><NavLink to="/login" onClick={closeSidebar}><MdLock /> Login Page</NavLink></li>
              <li><NavLink to="/register" onClick={closeSidebar}><MdAppRegistration /> Register</NavLink></li>
            </ul>
          )}
        </li>
      </ul>
    </div>
  )
}
