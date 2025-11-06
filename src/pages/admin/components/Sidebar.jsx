import { NavLink } from 'react-router-dom'
import { Home, MapPin, BarChart3, AlertTriangle } from 'lucide-react'  // Add icons (npm i lucide-react)

const menu = [
  { name: 'Dashboard', path: '/admin', icon: Home },

  { name: 'Map View', path: '/admin/map', icon: MapPin },
  { name: 'Analytics', path: '/admin/analytics', icon: BarChart3 }
]

export default function Sidebar() {
  return (
    <div className="w-64 bg-indigo-800 text-white p-6 flex flex-col h-screen">
      <h1 className="text-2xl font-bold mb-10 flex items-center gap-2">
        <AlertTriangle className="h-8 w-8" />
        CivicPulse Admin
      </h1>
      <nav className="space-y-2 flex-1">
        {menu.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 p-3 rounded-lg transition-all duration-200 ${
                isActive 
                  ? 'bg-indigo-900 text-white shadow-lg' 
                  : 'hover:bg-indigo-700 text-indigo-200'
              }`
            }
          >
            <item.icon className="h-5 w-5" />
            {item.name}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}