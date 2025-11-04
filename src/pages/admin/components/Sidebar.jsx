import { NavLink } from 'react-router-dom'

const menu = [
  { name: 'Complaints', path: '/admin' },
  { name: 'Map View', path: '/admin/map' },
  { name: 'Analytics', path: '/admin/analytics' },
]

export default function Sidebar() {
  return (
    <div className="w-64 bg-indigo-800 text-white p-6">
      <h1 className="text-2xl font-bold mb-10">CivicPulse Admin</h1>
      <nav className="space-y-2">
        {menu.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `block p-3 rounded-lg transition ${isActive ? 'bg-indigo-900' : 'hover:bg-indigo-700'}`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}