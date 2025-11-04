import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const categories = [
  'Potholes', 'Garbage Collection', 'Street Lights', 'Water Leakage',
  'Sewage Issues', 'Noise Pollution', 'Illegal Parking', 'Public Safety',
  'Broken Roads', 'Overgrowth', 'Uncollected Trash', 'Other'
]

export default function ReportComplaint() {
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('Potholes')
  const [area, setArea] = useState('')  // NEW
  const [image, setImage] = useState(null)
  const [imagePreview, setImagePreview] = useState('')
  const [location, setLocation] = useState({ lat: '', lng: '' })
  const [useManualLocation, setUseManualLocation] = useState(false)  // Toggle
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  // Get GPS
  const getLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation not supported')
      return
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({
          lat: pos.coords.latitude.toFixed(6),
          lng: pos.coords.longitude.toFixed(6)
        })
        setUseManualLocation(true)
      },
      () => alert('Location access denied')
    )
  }

  // Handle Image
  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setImage(file)
      setImagePreview(URL.createObjectURL(file))
    }
  }

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!description || !category || !image || !area) {
      alert('Fill all required fields!')
      return
    }
    if (!useManualLocation || (!location.lat || !location.lng)) {
      alert('Provide location (GPS or manual)')
      return
    }

    setLoading(true)
    const formData = new FormData()
    formData.append('description', description)
    formData.append('category', category)
    formData.append('area', area)
    formData.append('image', image)
    formData.append('lat', location.lat)
    formData.append('lng', location.lng)

    try {
      const token = localStorage.getItem('token')
      await axios.post('/api/complaints', formData, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      })
      alert('Complaint submitted!')
      navigate('/complaints')
    } catch (err) {
      alert(err.response?.data?.message || 'Failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Report New Issue
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Type of Problem *
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
              required
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Area / Locality */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Area / Locality *
            </label>
            <input
              type="text"
              placeholder="e.g., Karol Bagh, Delhi | Near India Gate | Sector 18, Noida"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description *
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
              placeholder="Describe the issue..."
              required
            />
          </div>

          {/* Image */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Upload Image *
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              required
            />
            {imagePreview && (
              <div className="mt-4">
                <img src={imagePreview} alt="Preview" className="w-full max-h-64 object-cover rounded-xl shadow-md" />
              </div>
            )}
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Location *
            </label>
            <div className="space-y-3">
              <button
                type="button"
                onClick={getLocation}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 rounded-xl font-semibold hover:from-green-600"
              >
                Auto-Detect My Location (GPS)
              </button>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={useManualLocation}
                  onChange={(e) => setUseManualLocation(e.target.checked)}
                  className="h-5 w-5 text-blue-600"
                />
                <label className="text-sm font-medium">Or enter manually</label>
              </div>

              {useManualLocation && (
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="number"
                    placeholder="Latitude"
                    value={location.lat}
                    onChange={(e) => setLocation({ ...location, lat: e.target.value })}
                    className="p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
                    step="any"
                    required={useManualLocation}
                  />
                  <input
                    type="number"
                    placeholder="Longitude"
                    value={location.lng}
                    onChange={(e) => setLocation({ ...location, lng: e.target.value })}
                    className="p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
                    step="any"
                    required={useManualLocation}
                  />
                </div>
              )}

              {location.lat && location.lng && (
                <p className="text-sm text-green-600">
                  Location: {location.lat}, {location.lng}
                </p>
              )}
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl font-bold text-lg hover:from-indigo-700 disabled:opacity-50"
          >
            {loading ? 'Submitting...' : 'Submit Complaint'}
          </button>
        </form>
      </div>
    </div>
  )
}