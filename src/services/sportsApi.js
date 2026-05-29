import axios from 'axios'

const API_KEY = import.meta.env.VITE_SPORTS_API_KEY
const BASE_URL = `https://www.thesportsdb.com/api/v1/json/${API_KEY}`

export async function getTeamsByLeague(league) {
  try {
    const response = await axios.get(
      `${BASE_URL}/search_all_teams.php?l=${encodeURIComponent(league)}`
    )
    return response.data.teams
  } catch (error) {
    throw new Error(`Error al obtener equipos de "${league}": ${error.message}`)
  }
}
