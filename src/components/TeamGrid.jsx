import PropTypes from 'prop-types'
import TeamCard from './TeamCard'

function TeamGrid({ teams, isFiltering }) {
  if (teams.length === 0) {
    return (
      <div className="team-grid-empty">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.35">
          <circle cx="11" cy="11" r="8"/>
          <path d="M21 21l-4.35-4.35"/>
          <path d="M8 11h6M11 8v6" transform="rotate(45 11 11)"/>
        </svg>
        <p>
          {isFiltering
            ? 'No hay equipos que coincidan con tu búsqueda'
            : 'No se encontraron equipos'}
        </p>
      </div>
    )
  }

  return (
    <div className="team-grid">
      {teams.map((team) => (
        <TeamCard
          key={team.idTeam}
          name={team.strTeam}
          badge={team.strBadge}
          league={team.strLeague}
          stadium={team.strStadium}
          formedYear={team.intFormedYear}
          country={team.strCountry}
          website={team.strWebsite}
          colour={team.strColour1}
        />
      ))}
    </div>
  )
}

TeamGrid.propTypes = {
  teams: PropTypes.array.isRequired,
  isFiltering: PropTypes.bool.isRequired,
}

export default TeamGrid