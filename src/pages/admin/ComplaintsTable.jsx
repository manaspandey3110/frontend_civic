import { useState, useEffect } from 'react'
import axios from 'axios'

export default function ComplaintsTable() {
  const [complaints, setComplaints] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchComplaints = async () => {
    const token = localStorage.getItem('token')
    const res = await axios.get('/api/admin/complaints', {
      headers: { Authorization: `Bearer ${token}` }
    })
    setComplaints(res.data)
    setLoading(false)
  }

  const updateStatus = async (id, status) => {
    const token = localStorage.getItem('token')
    await axios.patch(`/api/admin/complaints/${id}/status`, { status }, {
      headers: { Authorization: `Bearer ${token}` }
    })
    fetchComplaints()
  }

  useEffect(() => { fetchComplaints() }, [])

  if (loading) return <div className="p-8">Loading...</div>

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-6">All Complaints</h2>
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
              <th className="px-6 py-3 text-left">Description</th>
              <th className="px-6 py-3 text-left">Status</th>
              <th className="px-6 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {complaints.map(c => (
              <tr key={c._id}>
                <td className="px-6 py-4 text-sm">{c._id.slice(-6)}</td>
                <td className="px-6 py-4 text-sm max-w-xs truncate">{c.description}</td>
                <td className="px-6 py-4">
                  <select
                    value={c.status}
                    onChange={(e) => updateStatus(c._id, e.target.value)}
                    className="px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800"
                  >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="resolved">Resolved</option>
                  </select>
                </td>
                <td className="px-6 py-4 text-sm">
                  <button className="text-indigo-600 hover:underline">View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}