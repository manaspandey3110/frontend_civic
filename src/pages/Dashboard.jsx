import { Link } from 'react-router-dom'
import Logout from '../components/Logout'

export default function Dashboard() {
  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
  <h1 className="text-4xl font-bold text-gray-800">Citizen Dashboard</h1>
  <Logout />
</div>
      {/* <h1 className="text-4xl font-bold mb-8 text-gray-800">Citizen Dashboard</h1> */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
        <Link to="/report">
          <div className="bg-gradient-to-br from-red-500 to-pink-600 p-8 rounded-2xl shadow-xl text-white hover:scale-105 transition-transform">
            <h2 className="text-2xl font-bold">Report New Issue</h2>
            <p className="mt-2 opacity-90">File a complaint with photo & GPS</p>
          </div>
        </Link>

        <Link to="/complaints">
  <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-8 rounded-2xl shadow-xl text-white hover:scale-105 transition-transform">
    <h2 className="text-2xl font-bold">All Complaints</h2>
    <p className="mt-2 opacity-90">Browse & upvote community issues</p>
  </div>
</Link>

        <Link to="/my-complaints">
          <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-8 rounded-2xl shadow-xl text-white hover:scale-105 transition-transform">
            <h2 className="text-2xl font-bold">My Complaints</h2>
            <p className="mt-2 opacity-90">Track status & updates</p>
          </div>
        </Link>
      </div>
    </div>
  )
}