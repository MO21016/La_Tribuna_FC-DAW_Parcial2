import { useState, useEffect } from 'react'
import { getTeamsByLeague } from '../services/sportsApi'
import Navbar from '../components/Navbar'
import SearchBar from '../components/SearchBar'
import LeagueFilter from '../components/LeagueFilter'
import TeamGrid from '../components/TeamGrid'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'

function Home() {
  const [teams, setTeams] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')
  const [league, setLeague] = useState('Spanish La Liga')

  useEffect(() => {
    const controller = new AbortController()

    const fetchTeams = async () => {
      setLoading(true)
      setError(null)
      try {
        const data = await getTeamsByLeague(league, controller.signal)
        console.log(data)
        setTeams(data || [])
      } catch (err) {
        if (err.name !== 'CanceledError') setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchTeams()
    return () => controller.abort()
  }, [league])

  const handleLeagueChange = (newLeague) => {
    setSearch('')
    setLeague(newLeague)
  }

  const filteredTeams = teams.filter((team) =>
    team.strTeam.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="home">
      <Navbar />
      <div className="home-controls">
        <SearchBar search={search} setSearch={setSearch} />
        <LeagueFilter league={league} setLeague={handleLeagueChange} />
      </div>
      <main className="home-main">
        {loading && <Loader />}
        {error && !loading && <ErrorMessage message={error} />}
        {!loading && !error && (
          <TeamGrid
            teams={filteredTeams}
            isFiltering={search.length > 0}
          />
        )}
      </main>
    </div>
  )
}

export default Home