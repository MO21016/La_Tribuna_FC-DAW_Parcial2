import { useState } from 'react'
import PropTypes from 'prop-types'

const FallbackIcon = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.4">
    <circle cx="12" cy="12" r="10"/>
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10A15.3 15.3 0 0 1 12 2z"/>
    <path d="M2 12h20"/>
  </svg>
)

function TeamCard({ name, badge, league, stadium, formedYear, country, website, colour }) {
  const [imgError, setImgError] = useState(false)

  return (
    <div
      className="team-card"
      style={{ borderTop: `4px solid ${colour || '#ccc'}` }}
    >
      <div className="team-card-badge-wrap">
        {badge && !imgError ? (
          <img
            className="team-card-badge"
            src={badge}
            alt={`Escudo de ${name}`}
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="team-card-badge-fallback">
            <FallbackIcon />
          </div>
        )}
      </div>
      <div className="team-card-info">
        <h3 className="team-card-name">{name}</h3>
        <p className="team-card-detail">
          <svg className="detail-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/>
            <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/>
            <path d="M4 22h16"/>
            <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/>
            <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/>
            <path d="M18 2H6v7a6 6 0 0 0 12 0V2z"/>
          </svg>
          {league}
        </p>
        <p className="team-card-detail">
          <svg className="detail-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
            <polyline points="9 22 9 12 15 12 15 22"/>
          </svg>
          {stadium || 'Estadio desconocido'}
        </p>
        <p className="team-card-detail">
          <svg className="detail-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"/>
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10A15.3 15.3 0 0 1 12 2z"/>
            <path d="M2 12h20"/>
          </svg>
          {country || 'País desconocido'}
        </p>
        <p className="team-card-detail">
          <svg className="detail-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
            <line x1="16" y1="2" x2="16" y2="6"/>
            <line x1="8" y1="2" x2="8" y2="6"/>
            <line x1="3" y1="10" x2="21" y2="10"/>
          </svg>
          Fundado en {formedYear || 'N/A'}
        </p>
        {website && (
          <a
            className="team-card-website"
            href={`https://${website}`}
            target="_blank"
            rel="noreferrer"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
              <polyline points="15 3 21 3 21 9"/>
              <line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
            Sitio oficial
          </a>
        )}
      </div>
    </div>
  )
}

TeamCard.propTypes = {
  name: PropTypes.string.isRequired,
  badge: PropTypes.string,
  league: PropTypes.string,
  stadium: PropTypes.string,
  formedYear: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  country: PropTypes.string,
  website: PropTypes.string,
  colour: PropTypes.string,
}

export default TeamCard