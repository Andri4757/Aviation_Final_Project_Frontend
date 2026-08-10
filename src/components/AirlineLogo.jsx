import React from 'react'
export default function AirlineLogo({ airline }) {
  const code = airline?.code?.toUpperCase() || "?";

  return (
    <span
      className="airline-logo-wrap"
      title={airline?.name || code}
    >
      <span className="airline-logo-code">{code}</span>

      <img
        src={`https://www.gstatic.com/flights/airline_logos/70px/${code}.png`}
        alt={airline?.name || code}
        onError={(event) => {
          event.currentTarget.style.display = "none";
        }}
      />
    </span>
  );
}