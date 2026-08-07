import React, { useState } from 'react'
import EntityManager from '../components/EntityManager.jsx'

const airportLabel = item => `${item.code} - ${item.name}`
const airlineLabel = item => `${item.code} - ${item.name}`
const aircraftLabel = item => `${item.registrationNumber} - ${item.model}`
const gateLabel = item => `Gate ${item.name} - ${item.airport?.code || ''}`

const configs = {
  flights: {
    title: 'Flights', singular: 'Flight', endpoint: '/flights',
    fields: [
      { name: 'flightNumber', label: 'Flight Number', type: 'text' },
      { name: 'departureTime', label: 'Departure Time', type: 'datetime-local' },
      { name: 'arrivalTime', label: 'Arrival Time', type: 'datetime-local' },
      { name: 'status', label: 'Status', type: 'text' },
      { name: 'airline', label: 'Airline', type: 'select', endpoint: '/airlines', optionLabel: airlineLabel },
      { name: 'aircraft', label: 'Aircraft', type: 'select', endpoint: '/aircraft', optionLabel: aircraftLabel },
      { name: 'departureAirport', label: 'Departure Airport', type: 'select', endpoint: '/airports', optionLabel: airportLabel },
      { name: 'arrivalAirport', label: 'Arrival Airport', type: 'select', endpoint: '/airports', optionLabel: airportLabel },
      { name: 'gate', label: 'Gate', type: 'select', endpoint: '/gates', optionLabel: gateLabel },
    ],
  },
  airports: {
    title: 'Airports', singular: 'Airport', endpoint: '/airports',
    fields: [
      { name: 'code', label: 'Code', type: 'text' },
      { name: 'name', label: 'Name', type: 'text' },
      { name: 'city', label: 'City', type: 'text' },
      { name: 'country', label: 'Country', type: 'text' },
    ],
  },
  airlines: {
    title: 'Airlines', singular: 'Airline', endpoint: '/airlines',
    fields: [
      { name: 'code', label: 'Code', type: 'text' },
      { name: 'name', label: 'Name', type: 'text' },
    ],
  },
  aircraft: {
    title: 'Aircraft', singular: 'Aircraft', endpoint: '/aircraft',
    fields: [
      { name: 'registrationNumber', label: 'Registration Number', type: 'text' },
      { name: 'model', label: 'Model', type: 'text' },
      { name: 'capacity', label: 'Capacity', type: 'number' },
    ],
  },
  gates: {
    title: 'Gates', singular: 'Gate', endpoint: '/gates',
    fields: [
      { name: 'name', label: 'Gate Name', type: 'text' },
      { name: 'terminal', label: 'Terminal', type: 'text' },
      { name: 'airport', label: 'Airport', type: 'select', endpoint: '/airports', optionLabel: airportLabel },
    ],
  },
}

export default function AdminPage({ credentials }) {
  const [entity, setEntity] = useState('flights')

  return (
    <>
      <section className="card admin-nav">
        <h2>Admin</h2>
        <div className="button-row wrap">
          {Object.keys(configs).map(key => (
            <button key={key} className={entity === key ? 'active' : 'secondary'} onClick={() => setEntity(key)}>
              {configs[key].title}
            </button>
          ))}
        </div>
      </section>

      <EntityManager credentials={credentials} config={configs[entity]} />
    </>
  )
}
