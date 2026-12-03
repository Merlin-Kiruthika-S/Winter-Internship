import { NavLink, Outlet } from 'react-router-dom'
import '../task-management.css'

function Layout() {
  return (
    <div className="tm-layout">
      <aside className="tm-sidebar">
        <div className="tm-brand">
          <span className="tm-brand-icon">✓</span>
          <span>TaskFlow</span>
        </div>

        <p className="tm-menu-label">WORKSPACE</p>

        <nav className="tm-nav">
          <NavLink to="/workspace" end className={({ isActive }) =>
            isActive ? 'tm-nav-link active' : 'tm-nav-link'
          }>
            <span>⌂</span> Home
          </NavLink>

          <NavLink to="/workspace/tasks" className={({ isActive }) =>
            isActive ? 'tm-nav-link active' : 'tm-nav-link'
          }>
            <span>▤</span> My Tasks
          </NavLink>
        </nav>

        <div className="tm-sidebar-bottom">
          <div className="tm-avatar">MK</div>
          <div>
            <strong>My Workspace</strong>
            <small>Personal account</small>
          </div>
        </div>
      </aside>

      <main className="tm-main">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout