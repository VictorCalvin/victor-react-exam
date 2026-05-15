import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import '../styles/profile.css'
import '../styles/dashboard.css'

export default function UserProfile() {
  return (
    <div className="layout">
      <Sidebar />
      <div className="main-panel">
        <Navbar title="User Profile" />
        <div className="content">
          <div className="profile-layout">

            {/* Edit Form */}
            <div className="card">
              <div className="card-header">
                <div className="card-title">Edit Profile</div>
              </div>
              <div className="card-body">
                {/* Row 1 */}
                <div className="form-row">
                  <div className="form-group">
                    <label>Company (disabled)</label>
                    <input type="text" defaultValue="Creative Code Inc." disabled />
                  </div>
                  <div className="form-group">
                    <label>Username</label>
                    <input type="text"/>
                  </div>
                  <div className="form-group">
                    <label>Email Address</label>
                    <input type="email" placeholder="Email" />
                  </div>
                </div>

                {/* Row 2 */}
                <div className="form-row">
                  <div className="form-group">
                    <label>First Name</label>
                    <input type="text"/>
                  </div>
                  <div className="form-group">
                    <label>Last Name</label>
                    <input type="text"/>
                  </div>
                </div>

                {/* Address */}
                <div className="form-group">
                  <label>Address</label>
                  <input type="text" defaultValue="Bld Mihail Kogalniceanu, nr. 8 Bl 1, Sc 1, Ap 09" />
                </div>

                {/* City / Country / Postal */}
                <div className="form-row-3">
                  <div className="form-group">
                    <label>City</label>
                    <input type="text"/>
                  </div>
                  <div className="form-group">
                    <label>Country</label>
                    <input type="text"/>
                  </div>
                  <div className="form-group">
                    <label>Postal Code</label>
                    <input type="text" placeholder="ZIP Code" />
                  </div>
                </div>

                {/* About Me */}
                <div className="form-group">
                  <label>About Me</label>
                  <input type="text"/>
                </div>

                <button className="btn-primary">Update Profile</button>
              </div>
            </div>

            {/* Profile Card */}
            <div className="profile-card">
              <img
                className="profile-card-cover"
                src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHJvZmlsZSUyMGNhcmR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60"
                alt="cover"
              />
              <div className="profile-card-body">
                <img
                  className="profile-avatar"
                  src="https://i.pravatar.cc/90?img=47"
                  alt="avatar"
                />
                <div className="profile-name"></div>
                <div className="profile-username"></div>
                <div className="profile-bio">
                  Hey there! As you can see, it is already looking great.
                </div>
                <div className="profile-socials">
                  <a href="#">f</a>
                  <a href="#">𝕏</a>
                  <a href="#">G+</a>
                </div>
              </div>
            </div>

          </div>
        </div>
        <Footer />
      </div>
    </div>
  )
}