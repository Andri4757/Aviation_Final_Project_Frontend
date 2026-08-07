import React, { useEffect, useState } from 'react'
import { apiRequest } from '../api.js'

function displayValue(value) {
  if (value === null || value === undefined) return '-'
  if (typeof value === 'object') return value.code || value.name || value.registrationNumber || value.id
  if (typeof value === 'string' && value.includes('T') && !Number.isNaN(Date.parse(value))) {
    return new Date(value).toLocaleString()
  }
  return String(value)
}

export default function EntityManager({ credentials, config }) {
  const [rows, setRows] = useState([])
  const [options, setOptions] = useState({})
  const [form, setForm] = useState({})
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')

  async function load() {
    try {
      const data = await apiRequest(config.endpoint, credentials)
      setRows(data)

      const selectFields = config.fields.filter(field => field.type === 'select')
      const optionData = {}
      for (const field of selectFields) {
        optionData[field.name] = await apiRequest(field.endpoint, credentials)
      }
      setOptions(optionData)
    } catch (err) {
      setError(err.message)
    }
  }

  useEffect(() => {
    setForm({})
    setEditingId(null)
    load()
  }, [config.endpoint])

  function updateField(field, value) {
    setForm(current => ({ ...current, [field.name]: value }))
  }

  function buildBody() {
    const body = {}
    for (const field of config.fields) {
      const value = form[field.name]
      if (field.type === 'select') body[field.name] = { id: Number(value) }
      else if (field.type === 'number') body[field.name] = Number(value)
      else body[field.name] = value
    }
    return body
  }

  async function save(event) {
    event.preventDefault()
    setError('')
    try {
      const path = editingId ? `${config.endpoint}/${editingId}` : config.endpoint
      const method = editingId ? 'PUT' : 'POST'
      await apiRequest(path, credentials, { method, body: JSON.stringify(buildBody()) })
      setForm({})
      setEditingId(null)
      await load()
    } catch (err) {
      setError(err.message)
    }
  }

  function edit(row) {
    const values = {}
    for (const field of config.fields) {
      if (field.type === 'select') values[field.name] = String(row[field.name]?.id || '')
      else if (field.type === 'datetime-local') values[field.name] = row[field.name]?.slice(0, 16) || ''
      else values[field.name] = row[field.name] ?? ''
    }
    setForm(values)
    setEditingId(row.id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function remove(id) {
    if (!window.confirm('Delete this record?')) return
    try {
      await apiRequest(`${config.endpoint}/${id}`, credentials, { method: 'DELETE' })
      await load()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <section>
      <form className="card entity-form" onSubmit={save}>
        <h2>{editingId ? `Edit ${config.singular}` : `Add ${config.singular}`}</h2>
        <div className="form-grid">
          {config.fields.map(field => (
            <label key={field.name}>
              {field.label}
              {field.type === 'select' ? (
                <select
                  value={form[field.name] || ''}
                  onChange={e => updateField(field, e.target.value)}
                  required
                >
                  <option value="">Select...</option>
                  {(options[field.name] || []).map(item => (
                    <option key={item.id} value={item.id}>{field.optionLabel(item)}</option>
                  ))}
                </select>
              ) : (
                <input
                  type={field.type || 'text'}
                  value={form[field.name] ?? ''}
                  onChange={e => updateField(field, e.target.value)}
                  required
                />
              )}
            </label>
          ))}
        </div>
        {error && <p className="error">{error}</p>}
        <div className="button-row">
          <button type="submit">{editingId ? 'Save Changes' : 'Add'}</button>
          {editingId && <button type="button" className="secondary" onClick={() => { setEditingId(null); setForm({}) }}>Cancel</button>}
        </div>
      </form>

      <section className="card">
        <h2>{config.title}</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                {config.fields.map(field => <th key={field.name}>{field.label}</th>)}
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(row => (
                <tr key={row.id}>
                  <td>{row.id}</td>
                  {config.fields.map(field => <td key={field.name}>{displayValue(row[field.name])}</td>)}
                  <td className="actions">
                    <button onClick={() => edit(row)}>Edit</button>
                    <button className="danger" onClick={() => remove(row.id)}>Delete</button>
                  </td>
                </tr>
              ))}
              {rows.length === 0 && <tr><td colSpan={config.fields.length + 2}>No records.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </section>
  )
}
