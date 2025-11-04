export default function Analytics() {
  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-6">Analytics</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-lg font-semibold text-gray-700">Total Complaints</h3>
          <p className="text-3xl font-bold text-indigo-600">142</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-lg font-semibold text-gray-700">Resolved</h3>
          <p className="text-3xl font-bold text-green-600">89</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-lg font-semibold text-gray-700">Avg. Resolution Time</h3>
          <p className="text-3xl font-bold text-blue-600">2.4 days</p>
        </div>
      </div>
    </div>
  )
}