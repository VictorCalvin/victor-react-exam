import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import {
  PieChart, Pie, Cell, Tooltip,
  LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer,
  BarChart, Bar
} from 'recharts'
import { MdRefresh, MdCalendarToday, MdTimer, MdFavorite } from 'react-icons/md'
import '../styles/dashboard.css'

// Chart data
const emailData = [
  { name: 'Open', value: 40 },
  { name: 'Bounce', value: 20 },
  { name: 'Unsubscribe', value: 40 },
]
const EMAIL_COLORS = ['#23CCEF', '#F25B3A', '#FFA534']

const behaviorData = [
  { time: '9AM', open: 50, click: 20, second: 10 },
  { time: '12AM', open: 200, click: 80, second: 50 },
  { time: '3PM', open: 420, click: 180, second: 90 },
  { time: '6PM', open: 480, click: 220, second: 120 },
  { time: '9PM', open: 530, click: 300, second: 180 },
  { time: '12PM', open: 580, click: 360, second: 240 },
  { time: '3AM', open: 610, click: 400, second: 280 },
  { time: '6AM', open: 590, click: 420, second: 300 },
]

const salesData = [
  { month: 'Jan', tesla: 300, bmw: 200 },
  { month: 'Feb', tesla: 350, bmw: 280 },
  { month: 'Mar', tesla: 500, bmw: 350 },
  { month: 'Apr', tesla: 700, bmw: 420 },
  { month: 'Mai', tesla: 580, bmw: 500 },
  { month: 'Jun', tesla: 620, bmw: 530 },
  { month: 'Jul', tesla: 700, bmw: 480 },
  { month: 'Aug', tesla: 580, bmw: 400 },
  { month: 'Sep', tesla: 620, bmw: 450 },
  { month: 'Oct', tesla: 640, bmw: 500 },
  { month: 'Nov', tesla: 700, bmw: 630 },
  { month: 'Dec', tesla: 850, bmw: 700 },
]

const countries = [
  { flag: '🇺🇸', name: 'USA', sales: 2920, pct: 53.23 },
  { flag: '🇩🇪', name: 'Germany', sales: 1300, pct: 20.43 },
  { flag: '🇦🇺', name: 'Australia', sales: 760, pct: 10.35 },
  { flag: '🇬🇧', name: 'United Kingdom', sales: 690, pct: 7.87 },
  { flag: '🇷🇴', name: 'Romania', sales: 600, pct: 5.94 },
  { flag: '🇧🇷', name: 'Brasil', sales: 550, pct: 4.34 },
]

const tasks = [
  { id: 1, text: 'Sign contract for "What are conference organizers afraid of?"', done: false },
  { id: 2, text: 'Lines From Great Russian Literature? Or E-mails From My Boss?', done: true },
  { id: 3, text: 'Flooded: One year later, assessing what was lost and what was found when a ravaging rain swept through metro Detroit', done: true },
  { id: 4, text: 'Create 4 Invisible User Experiences you Never Knew About', done: true },
  { id: 5, text: 'Read "Following makes Medium better"', done: false },
  { id: 6, text: 'Unfollow 5 enemies from twitter', done: true },
]

export default function Dashboard() {
  return (
    <div className="layout">
      <Sidebar />
      <div className="main-panel">
        <Navbar title="Dashboard" />
        <div className="content">

          {/* Stat Cards */}
          <div className="stat-cards">
            <div className="stat-card">
              <div className="stat-icon" style={{ color: '#FFA534' }}>⊙</div>
              <div className="stat-info">
                <div className="stat-label">Number</div>
                <div className="stat-value">150GB</div>
                <div className="stat-footer"><MdRefresh size={12} /> Update Now</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon" style={{ color: '#23CCEF' }}>✦</div>
              <div className="stat-info">
                <div className="stat-label">Revenue</div>
                <div className="stat-value">$1,345</div>
                <div className="stat-footer"><MdCalendarToday size={12} /> Last day</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon" style={{ color: '#F25B3A' }}>⌘</div>
              <div className="stat-info">
                <div className="stat-label">Errors</div>
                <div className="stat-value">23</div>
                <div className="stat-footer"><MdTimer size={12} /> In the last hour</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon" style={{ color: '#F25B3A' }}>
                <MdFavorite />
              </div>
              <div className="stat-info">
                <div className="stat-label">Followers</div>
                <div className="stat-value">+45K</div>
                <div className="stat-footer"><MdRefresh size={12} /> Update now</div>
              </div>
            </div>
          </div>

          {/* Global Sales */}
          <div className="card">
            <div className="card-header">
              <div className="card-title">Global Sales by Top Locations</div>
              <div className="card-subtitle">All products that were shipped</div>
            </div>
            <div className="card-body sales-grid">
              <table className="sales-table">
                <tbody>
                  {countries.map(c => (
                    <tr key={c.name}>
                      <td>{c.flag}</td>
                      <td>
                        <div className="country-name">{c.name}</div>
                        <div className="progress-bar-wrap">
                          <div className="progress-bar-fill" style={{ width: `${c.pct}%` }} />
                        </div>
                      </td>
                      <td>{c.sales.toLocaleString()}</td>
                      <td>{c.pct}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {/* World Map placeholder */}
              <div style={{
                background: '#f8f8f8', borderRadius: 6,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#ccc', fontSize: 13, minHeight: 160
              }}>
                🗺 World Map (integrate vector-map library here)
              </div>
            </div>
          </div>

          {/* Email Stats + User Behavior */}
          <div className="two-col">
            <div className="card">
              <div className="card-header">
                <div className="card-title">Email Statistics</div>
                <div className="card-subtitle">Last Campaign Performance</div>
              </div>
              <div className="card-body">
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie data={emailData} cx="50%" cy="50%" outerRadius={85} dataKey="value">
                      {emailData.map((_, i) => (
                        <Cell key={i} fill={EMAIL_COLORS[i]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="chart-legend">
                  {emailData.map((d, i) => (
                    <span key={d.name}>
                      <span className="legend-dot" style={{ background: EMAIL_COLORS[i] }} />
                      {d.name}
                    </span>
                  ))}
                </div>
                <div style={{ fontSize: 11, color: '#aaa', marginTop: 10 }}>
                  ⏱ Campaign sent 2 days ago
                </div>
              </div>
            </div>

            <div className="card">
              <div className="card-header">
                <div className="card-title">Users Behavior</div>
                <div className="card-subtitle">24 Hours performance</div>
              </div>
              <div className="card-body">
                <ResponsiveContainer width="100%" height={220}>
                  <LineChart data={behaviorData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="time" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Line type="monotone" dataKey="open" stroke="#23CCEF" strokeWidth={2} dot={{ r: 4 }} />
                    <Line type="monotone" dataKey="click" stroke="#F25B3A" strokeWidth={2} dot={{ r: 4 }} />
                    <Line type="monotone" dataKey="second" stroke="#FFA534" strokeWidth={2} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
                <div className="chart-legend">
                  <span><span className="legend-dot" style={{ background: '#23CCEF' }} />Open</span>
                  <span><span className="legend-dot" style={{ background: '#F25B3A' }} />Click</span>
                  <span><span className="legend-dot" style={{ background: '#FFA534' }} />Click Second Time</span>
                </div>
                <div style={{ fontSize: 11, color: '#aaa', marginTop: 10 }}>↻ Updated 3 minutes ago</div>
              </div>
            </div>
          </div>

          {/* 2017 Sales + Tasks */}
          <div className="two-col">
            <div className="card">
              <div className="card-header">
                <div className="card-title">2017 Sales</div>
                <div className="card-subtitle">All products including Taxes</div>
              </div>
              <div className="card-body">
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Bar dataKey="tesla" fill="#23CCEF" />
                    <Bar dataKey="bmw" fill="#F25B3A" />
                  </BarChart>
                </ResponsiveContainer>
                <div className="chart-legend">
                  <span><span className="legend-dot" style={{ background: '#23CCEF' }} />Tesla Model S</span>
                  <span><span className="legend-dot" style={{ background: '#F25B3A' }} />BMW 5 Series</span>
                </div>
                <div style={{ fontSize: 11, color: '#23CCEF', marginTop: 10 }}>✓ Data Information certified</div>
              </div>
            </div>

            <div className="card">
              <div className="card-header">
                <div className="card-title">Tasks</div>
                <div className="card-subtitle">Backend development</div>
              </div>
              <div className="card-body">
                {tasks.map(t => (
                  <div className="task-item" key={t.id}>
                    <input type="checkbox" defaultChecked={t.done} />
                    <span style={{ textDecoration: t.done ? 'none' : 'none' }}>{t.text}</span>
                    <div className="task-actions">
                      <span>✏</span>
                      <span>✕</span>
                    </div>
                  </div>
                ))}
                <div style={{ fontSize: 11, color: '#aaa', marginTop: 10 }}>↻ Updated 3 minutes ago</div>
              </div>
            </div>
          </div>

        </div>
        <Footer />
      </div>
    </div>
  )
}
