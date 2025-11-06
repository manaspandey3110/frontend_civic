// frontend/src/pages/admin/Dashboard.jsx

import { Routes, Route } from 'react-router-dom'

import Sidebar from './components/Sidebar.jsx'

import ComplaintsTable from './ComplaintsTable.jsx'

import Analytics from './components/Analytics.jsx'  // ← NOW CORRECT



export default function AdminDashboard() {

  return (

    <div className="flex h-screen bg-gray-100">

      <Sidebar />

      <div className="flex-1 overflow-auto">

        <Routes>

          <Route path="/" element={<ComplaintsTable />} />

          <Route path="/complaints" element={<ComplaintsTable />} />

          <Route path="/analytics" element={<Analytics />} />

        </Routes>

      </div>

    </div>

  )

}