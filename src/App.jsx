/*
Patient-Doctor + Profit Radar Prototype (React + Tailwind)
- React Router for navigation
- TailwindCSS for styling

SETUP:
1. npm create vite@latest mediapp -- --template react
2. cd mediapp && npm install
3. npm install react-router-dom
4. Setup Tailwind (see https://tailwindcss.com/docs/guides/vite)
5. Replace src/App.jsx with this code.
6. npm run dev
*/

import React, { useState, useMemo } from 'react'
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom'

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 text-gray-800">
        <header className="bg-white shadow">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <h1 className="text-2xl font-semibold">MediTrack Prototype</h1>
            <nav className="flex gap-3">
              <NavLink to="/patients">Patients</NavLink>
              <NavLink to="/doctors">Doctors</NavLink>
              <NavLink to="/profit">Profit Radar</NavLink>
            </nav>
          </div>
        </header>

        <main className="max-w-6xl mx-auto p-4">
          <Routes>
            <Route path="/" element={<Navigate to="/patients" replace />} />
            <Route path="/patients" element={<PatientsPage />} />
            <Route path="/doctors" element={<DoctorsPage />} />
            <Route path="/profit" element={<ProfitRadarPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <footer className="text-center text-sm text-gray-500 py-6">
          Prototype — React + TailwindCSS — No backend (dummy data)
        </footer>
      </div>
    </Router>
  )
}

function NavLink({ to, children }) {
  return (
    <Link to={to} className="px-3 py-2 rounded-md hover:bg-gray-100 transition-colors">{children}</Link>
  )
}

/* ------------------ Dummy data ------------------ */
const initialPatients = [
  { id: 1, name: 'Juan Dela Cruz', age: 34, condition: 'Hypertension', phone: '0917-000-0001' },
  { id: 2, name: 'Maria Clara', age: 28, condition: 'Asthma', phone: '0917-000-0002' },
  { id: 3, name: 'Pedro Santos', age: 45, condition: 'Diabetes', phone: '0917-000-0003' },
]

const initialDoctors = [
  { id: 1, name: 'Dr. Anna Reyes', specialty: 'Cardiology', available: true },
  { id: 2, name: 'Dr. Luis Gomez', specialty: 'Pulmonology', available: false },
  { id: 3, name: 'Dr. Rico Tan', specialty: 'General Medicine', available: true },
]

/* ------------------ Patients Page ------------------ */
function PatientsPage() {
  const [patients, setPatients] = useState(initialPatients)
  const [query, setQuery] = useState('')
  const [showAdd, setShowAdd] = useState(false)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return patients
    return patients.filter(p =>
      p.name.toLowerCase().includes(q) ||
      String(p.age).includes(q) ||
      p.condition.toLowerCase().includes(q) ||
      p.phone.includes(q)
    )
  }, [patients, query])

  function addPatient(patient) {
    setPatients(prev => [{ ...patient, id: Date.now() }, ...prev])
    setShowAdd(false)
  }

  function deletePatient(id) {
    if (!confirm('Delete this patient?')) return
    setPatients(prev => prev.filter(p => p.id !== id))
  }

  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Patients</h2>
        <div className="flex items-center gap-2">
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search patients..." className="px-3 py-2 border rounded-md shadow-sm focus:outline-none" />
          <button onClick={() => setShowAdd(true)} className="px-4 py-2 bg-blue-600 text-white rounded-md shadow hover:bg-blue-700">+ Add Patient</button>
        </div>
      </div>

      <div className="bg-white shadow rounded-md overflow-x-auto">
        <table className="min-w-full text-left">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Age</th>
              <th className="px-4 py-3">Condition</th>
              <th className="px-4 py-3">Phone</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id} className="border-t">
                <td className="px-4 py-3">{p.name}</td>
                <td className="px-4 py-3">{p.age}</td>
                <td className="px-4 py-3">{p.condition}</td>
                <td className="px-4 py-3">{p.phone}</td>
                <td className="px-4 py-3">
                  <button onClick={() => alert(JSON.stringify(p, null, 2))} className="mr-2 px-3 py-1 border rounded-md">View</button>
                  <button onClick={() => deletePatient(p.id)} className="px-3 py-1 border rounded-md text-red-600">Delete</button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && <tr><td colSpan={5} className="px-4 py-6 text-center text-gray-500">No patients found.</td></tr>}
          </tbody>
        </table>
      </div>

      {showAdd && <Modal onClose={() => setShowAdd(false)}><AddPatientForm onCancel={() => setShowAdd(false)} onAdd={addPatient} /></Modal>}
    </section>
  )
}

function AddPatientForm({ onAdd, onCancel }) {
  const [name, setName] = useState('')
  const [age, setAge] = useState('')
  const [condition, setCondition] = useState('')
  const [phone, setPhone] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!name.trim()) return alert('Name is required')
    onAdd({ name: name.trim(), age: parseInt(age) || 0, condition: condition.trim(), phone: phone.trim() })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 w-full max-w-md">
      <h3 className="text-lg font-semibold">Add New Patient</h3>
      <div>
        <label className="block text-sm">Name</label>
        <input value={name} onChange={e => setName(e.target.value)} className="w-full px-3 py-2 border rounded-md" />
      </div>
      <div>
        <label className="block text-sm">Age</label>
        <input value={age} onChange={e => setAge(e.target.value)} type="number" className="w-full px-3 py-2 border rounded-md" />
      </div>
      <div>
        <label className="block text-sm">Condition</label>
        <input value={condition} onChange={e => setCondition(e.target.value)} className="w-full px-3 py-2 border rounded-md" />
      </div>
      <div>
        <label className="block text-sm">Phone</label>
        <input value={phone} onChange={e => setPhone(e.target.value)} className="w-full px-3 py-2 border rounded-md" />
      </div>
      <div className="flex justify-end gap-2">
        <button type="button" onClick={onCancel} className="px-4 py-2 border rounded-md">Cancel</button>
        <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded-md">Save</button>
      </div>
    </form>
  )
}

/* ------------------ Doctors Page ------------------ */
function DoctorsPage() {
  const [doctors] = useState(initialDoctors)
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return doctors
    return doctors.filter(d => d.name.toLowerCase().includes(q) || d.specialty.toLowerCase().includes(q))
  }, [doctors, query])

  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Doctors</h2>
        <div className="flex items-center gap-2">
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search doctors..." className="px-3 py-2 border rounded-md shadow-sm focus:outline-none" />
        </div>
      </div>

      <div className="bg-white shadow rounded-md overflow-x-auto">
        <table className="min-w-full text-left">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Specialty</th>
              <th className="px-4 py-3">Availability</th>
              <th className="px-4 py-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(d => (
              <tr key={d.id} className="border-t">
                <td className="px-4 py-3">{d.name}</td>
                <td className="px-4 py-3">{d.specialty}</td>
                <td className="px-4 py-3">{d.available ? 'Available' : 'Not available'}</td>
                <td className="px-4 py-3">
                  <button onClick={() => alert(`${d.name} - ${d.specialty}`)} className="px-3 py-1 border rounded-md">Details</button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && <tr><td colSpan={4} className="px-4 py-6 text-center text-gray-500">No doctors found.</td></tr>}
          </tbody>
        </table>
      </div>
    </section>
  )
}

/* ------------------ Profit Radar Page ------------------ */
function ProfitRadarPage() {
  const [projects, setProjects] = useState([
    { id: 1, name: 'Clinic Renovation', budget: 50000, spent: 42000 },
    { id: 2, name: 'X-Ray Equipment', budget: 80000, spent: 85000 },
    { id: 3, name: 'Health Outreach', budget: 30000, spent: 15000 },
  ])

  const totalBudget = projects.reduce((acc, p) => acc + p.budget, 0)
  const totalSpent = projects.reduce((acc, p) => acc + p.spent, 0)
  const diff = totalBudget - totalSpent

  return (
    <section>
      <h2 className="text-xl font-semibold mb-4">Profit Radar</h2>
      <div className="bg-white p-4 rounded-md shadow">
        <p className="text-gray-700 mb-2">Total Budget: ₱{totalBudget.toLocaleString()}</p>
        <p className="text-gray-700 mb-2">Total Spent: ₱{totalSpent.toLocaleString()}</p>
        <p className={`font-semibold ${diff < 0 ? 'text-red-600' : 'text-green-600'}`}>
          {diff < 0 ? `Over Budget by ₱${Math.abs(diff).toLocaleString()}` : `Within Budget by ₱${diff.toLocaleString()}`}
        </p>
      </div>

      <table className="min-w-full mt-6 text-left bg-white rounded-md shadow overflow-hidden">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-3">Project</th>
            <th className="px-4 py-3">Budget (₱)</th>
            <th className="px-4 py-3">Spent (₱)</th>
            <th className="px-4 py-3">Status</th>
          </tr>
        </thead>
        <tbody>
          {projects.map(p => {
            const remaining = p.budget - p.spent
            return (
              <tr key={p.id} className="border-t">
                <td className="px-4 py-3">{p.name}</td>
                <td className="px-4 py-3">{p.budget.toLocaleString()}</td>
                <td className="px-4 py-3">{p.spent.toLocaleString()}</td>
                <td className={`px-4 py-3 font-medium ${remaining < 0 ? 'text-red-600' : 'text-green-600'}`}>
                  {remaining < 0 ? `Over by ₱${Math.abs(remaining).toLocaleString()}` : `Under by ₱${remaining.toLocaleString()}`}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </section>
  )
}

/* ------------------ Modal ------------------ */
function Modal({ children, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 relative">
        <button onClick={onClose} className="absolute top-3 right-3 px-2 py-1 rounded-md">✕</button>
        {children}
      </div>
    </div>
  )
}

function NotFound() {
  return (
    <div className="text-center py-20">
      <h3 className="text-2xl font-semibold">404 — Not Found</h3>
      <p className="mt-2 text-gray-500">Try visiting the Patients, Doctors, or Profit pages.</p>
    </div>
  )
}