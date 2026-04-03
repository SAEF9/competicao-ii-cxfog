// Interface para membros da equipe
export interface TeamMember {
  id: string
  name: string
  role: "competidor" | "tecnico"
}

// Interface para equipes
export interface Team {
  id: string
  name: string
  category: string
  members: TeamMember[]
}

// Interface para categorias
export interface Category {
  id: string
  name: string
  description: string
}

// Interface para lançamentos
export interface Launch {
  id: string
  teamId: string
  categoryId: string
  distance: number // distância em metros
  order: number // ordem do lançamento
  timestamp: number
}

// Local Storage keys
const TEAMS_KEY = "rocket-competition-teams"
const CATEGORIES_KEY = "rocket-competition-categories"
const LAUNCHES_KEY = "rocket-competition-launches"
const COMPETITION_HISTORY_KEY = "rocket-competition-history"

// Interface para histórico de competição
export interface CompetitionHistory {
  id: string
  name: string
  year: number
  date: string
  archivedAt: number
  teams: Team[]
  categories: Category[]
  launches: Launch[]
  ranking: { teamId: string; teamName: string; category: string; bestDistance: number; position: number }[]
}

// Funções para manipular equipes
export function getTeams(): Team[] {
  if (typeof window === "undefined") return []
  const teams = localStorage.getItem(TEAMS_KEY)
  return teams ? JSON.parse(teams) : []
}

export function saveTeam(team: Team): void {
  if (typeof window === "undefined") return
  const teams = getTeams()
  const index = teams.findIndex((t) => t.id === team.id)

  if (index >= 0) {
    teams[index] = team
  } else {
    teams.push(team)
  }

  localStorage.setItem(TEAMS_KEY, JSON.stringify(teams))
}

export function deleteTeam(id: string): void {
  if (typeof window === "undefined") return
  const teams = getTeams()
  const filteredTeams = teams.filter((team) => team.id !== id)
  localStorage.setItem(TEAMS_KEY, JSON.stringify(filteredTeams))
}

// Funções para manipular categorias
export function getCategories(): Category[] {
  if (typeof window === "undefined") return []
  const categories = localStorage.getItem(CATEGORIES_KEY)
  return categories ? JSON.parse(categories) : []
}

export function saveCategory(category: Category): void {
  if (typeof window === "undefined") return
  const categories = getCategories()
  const index = categories.findIndex((c) => c.id === category.id)

  if (index >= 0) {
    categories[index] = category
  } else {
    categories.push(category)
  }

  localStorage.setItem(CATEGORIES_KEY, JSON.stringify(categories))
}

export function deleteCategory(id: string): void {
  if (typeof window === "undefined") return
  const categories = getCategories()
  const filteredCategories = categories.filter((category) => category.id !== id)
  localStorage.setItem(CATEGORIES_KEY, JSON.stringify(filteredCategories))
}

// Funções para manipular lançamentos
export function getLaunches(): Launch[] {
  if (typeof window === "undefined") return []
  const launches = localStorage.getItem(LAUNCHES_KEY)
  return launches ? JSON.parse(launches) : []
}

export function saveLaunch(launch: Launch): void {
  if (typeof window === "undefined") return
  const launches = getLaunches()
  const index = launches.findIndex((l) => l.id === launch.id)

  if (index >= 0) {
    launches[index] = launch
  } else {
    launches.push(launch)
  }

  localStorage.setItem(LAUNCHES_KEY, JSON.stringify(launches))
}

export function deleteLaunch(id: string): void {
  if (typeof window === "undefined") return
  const launches = getLaunches()
  const filteredLaunches = launches.filter((launch) => launch.id !== id)
  localStorage.setItem(LAUNCHES_KEY, JSON.stringify(filteredLaunches))
}

// Funções para obter rankings
export function getTeamBestLaunch(teamId: string, categoryId?: string): number {
  const launches = getLaunches().filter(
    (launch) => launch.teamId === teamId && (categoryId ? launch.categoryId === categoryId : true),
  )

  if (launches.length === 0) return 0

  return Math.max(...launches.map((launch) => launch.distance))
}

export function getGeneralRanking(): { team: Team; bestDistance: number }[] {
  const teams = getTeams()

  const ranking = teams.map((team) => ({
    team,
    bestDistance: getTeamBestLaunch(team.id),
  }))

  return ranking.sort((a, b) => b.bestDistance - a.bestDistance)
}

export function getCategoryRanking(categoryId: string): { team: Team; bestDistance: number }[] {
  const teams = getTeams().filter((team) => team.category === categoryId)

  const ranking = teams.map((team) => ({
    team,
    bestDistance: getTeamBestLaunch(team.id, categoryId),
  }))

  return ranking.sort((a, b) => b.bestDistance - a.bestDistance)
}

// Funções para histórico de competições
export function getCompetitionHistory(): CompetitionHistory[] {
  if (typeof window === "undefined") return []
  const history = localStorage.getItem(COMPETITION_HISTORY_KEY)
  return history ? JSON.parse(history) : []
}

export function archiveCurrentCompetition(name: string, year: number): CompetitionHistory | null {
  if (typeof window === "undefined") return null
  
  const teams = getTeams()
  const categories = getCategories()
  const launches = getLaunches()
  
  if (teams.length === 0) return null
  
  // Gerar ranking com posições
  const generalRanking = getGeneralRanking()
  const ranking = generalRanking.map((item, index) => ({
    teamId: item.team.id,
    teamName: item.team.name,
    category: item.team.category,
    bestDistance: item.bestDistance,
    position: index + 1
  }))
  
  const archive: CompetitionHistory = {
    id: crypto.randomUUID(),
    name,
    year,
    date: new Date().toISOString(),
    archivedAt: Date.now(),
    teams,
    categories,
    launches,
    ranking
  }
  
  // Salvar no histórico
  const history = getCompetitionHistory()
  history.unshift(archive)
  localStorage.setItem(COMPETITION_HISTORY_KEY, JSON.stringify(history))
  
  return archive
}

export function clearCurrentCompetition(): void {
  if (typeof window === "undefined") return
  localStorage.removeItem(TEAMS_KEY)
  localStorage.removeItem(CATEGORIES_KEY)
  localStorage.removeItem(LAUNCHES_KEY)
}

export function deleteCompetitionFromHistory(id: string): void {
  if (typeof window === "undefined") return
  const history = getCompetitionHistory()
  const filteredHistory = history.filter((comp) => comp.id !== id)
  localStorage.setItem(COMPETITION_HISTORY_KEY, JSON.stringify(filteredHistory))
}

export function getCompetitionById(id: string): CompetitionHistory | null {
  const history = getCompetitionHistory()
  return history.find((comp) => comp.id === id) || null
}
