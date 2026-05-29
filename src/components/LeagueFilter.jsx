import PropTypes from 'prop-types'
import { LEAGUES } from '../constants/leagues'

function LeagueFilter({ league, setLeague }) {
  return (
    <div className="league-filter-wrapper">
      <svg className="league-filter-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/>
        <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/>
        <path d="M4 22h16"/>
        <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/>
        <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/>
        <path d="M18 2H6v7a6 6 0 0 0 12 0V2z"/>
      </svg>
      <label className="league-filter-label">Liga</label>
      <select
        className="league-filter-select"
        value={league}
        onChange={(e) => setLeague(e.target.value)}
      >
        {LEAGUES.map((l) => (
          <option key={l.value} value={l.value}>{l.label}</option>
        ))}
      </select>
    </div>
  )
}

LeagueFilter.propTypes = {
  league: PropTypes.string.isRequired,
  setLeague: PropTypes.func.isRequired,
}

export default LeagueFilter