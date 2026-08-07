const configuredUrl = import.meta.env.VITE_API_URL || 'http://localhost:8080/api'
const API_URL = configuredUrl.replace(/\/$/, '')

export async function apiRequest(path, credentials, options = {}) {
  const headers = {
    Authorization: `Basic ${btoa(`${credentials.username}:${credentials.password}`)}`,
    ...(options.body ? { 'Content-Type': 'application/json' } : {}),
    ...options.headers,
  }

  let response
  try {
    response = await fetch(`${API_URL}${path}`, { ...options, headers })
  } catch {
    throw new Error('Cannot connect to the API. Make sure the Spring Boot backend is running.')
  }

  if (response.status === 401) {
    throw new Error('Invalid username or password.')
  }

  if (!response.ok) {
    if (response.status === 400) {
      throw new Error('The request is invalid. Check the form values and relationships.')
    }
    if (response.status === 404) {
      throw new Error('The requested record was not found.')
    }
    if (response.status === 409 || response.status === 500) {
      throw new Error('This record may still be referenced by another record and cannot be changed or deleted.')
    }
    throw new Error(`Request failed with status ${response.status}.`)
  }

  if (response.status === 204) return null
  return response.json()
}
