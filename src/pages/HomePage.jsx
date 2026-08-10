import React, { useEffect, useState } from 'react'
import { apiRequest } from '../api.js'
import AirlineLogo from '../components/AirlineLogo.jsx'

function formatDate(value) {
  if (!value) return '-'
  return new Date(value).toLocaleString()
}

function FlightTable({ title, flights, direction }) {
  return (
    <section className="card">
      <h2>{title}</h2>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Flight</th>
              <th>Airline</th>
              <th>{direction}</th>
              <th>Time</th>
              <th>Gate</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {flights.map(flight => (
              <tr key={flight.id}>
                <td>
                  <div className="flight-airline">
                    <AirlineLogo airline={flight.airline} />

                    <strong>{flight.flightNumber}</strong>
                  </div>
                </td>

                <td>
                  {flight.airline?.name || '-'}
                </td>

                <td>
                  {direction === 'From'
                    ? flight.departureAirport?.code
                    : flight.arrivalAirport?.code}
                </td>

                <td>
                  {formatDate(
                    direction === 'From'
                      ? flight.arrivalTime
                      : flight.departureTime
                  )}
                </td>

                <td>
                  {flight.gate?.name || '-'}
                </td>

                <td>
                  <span className="status-badge">
                    {flight.status}
                  </span>
                </td>
              </tr>
            ))}

            {flights.length === 0 && (
              <tr>
                <td colSpan="6">
                  No flights found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default function HomePage({ credentials }) {
  const [airports, setAirports] = useState([])
  const [airportId, setAirportId] = useState('')
  const [arrivals, setArrivals] = useState([])
  const [departures, setDepartures] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadAirports() {
      setError('')

      try {
        const data = await apiRequest('/airports', credentials)

        setAirports(data)

        if (data.length > 0) {
          setAirportId(String(data[0].id))
        }
      } catch (err) {
        setError(err.message)
      }
    }

    loadAirports()
  }, [credentials])

  useEffect(() => {
    if (!airportId) {
      setArrivals([])
      setDepartures([])
      return
    }

    async function loadFlights() {
      setLoading(true)
      setError('')

      try {
        const [arrivalData, departureData] = await Promise.all([
          apiRequest(`/flights/arrivals/${airportId}`, credentials),
          apiRequest(`/flights/departures/${airportId}`, credentials),
        ])

        setArrivals(arrivalData)
        setDepartures(departureData)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadFlights()
  }, [airportId, credentials])

  return (
    <>
      <section className="card airport-selector">
        <div>
          <h2>Airport Operations</h2>

          <p>
            Select an airport to view current arrivals and departures.
          </p>
        </div>

        <select
          value={airportId}
          onChange={e => setAirportId(e.target.value)}
          disabled={airports.length === 0}
        >
          {airports.length === 0 && (
            <option>No airports available</option>
          )}

          {airports.map(airport => (
            <option key={airport.id} value={airport.id}>
              {airport.code} - {airport.name}
            </option>
          ))}
        </select>
      </section>

      {loading && (
        <p className="info-message">
          Loading flight information...
        </p>
      )}

      {error && (
        <p className="error">
          {error}
        </p>
      )}

      <div className="two-column">
        <FlightTable
          title="Arrivals"
          flights={arrivals}
          direction="From"
        />

        <FlightTable
          title="Departures"
          flights={departures}
          direction="To"
        />
      </div>
    </>
  )
}