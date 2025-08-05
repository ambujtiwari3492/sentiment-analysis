// Placeholder API functions for future backend integration

export interface DashboardMetrics {
  overallVibeScore: number
  positiveNegativeRatio: number
  stressIndicator: string
  trend: string
}

export interface TeamVibe {
  id: number
  name: string
  currentVibe: string
  topEmotions: string[]
  lastUpdated: string
  vibeScore: number
}

export interface VibeChartData {
  date: string
  vibeScore: number
  positivity: number
  negativity: number
}

// TODO: Replace with actual API calls
export async function fetchDashboardMetrics(): Promise<DashboardMetrics> {
  // const response = await fetch('/api/dashboard-metrics')
  // return response.json()

  // Mock data for now
  return {
    overallVibeScore: 78,
    positiveNegativeRatio: 3.2,
    stressIndicator: "Medium",
    trend: "up",
  }
}

export async function fetchTeamVibes(): Promise<TeamVibe[]> {
  // const response = await fetch('/api/team-vibes')
  // return response.json()

  // Mock data for now
  return [
    {
      id: 1,
      name: "Engineering Team",
      currentVibe: "Positive",
      topEmotions: ["Focused", "Determined", "Satisfied"],
      lastUpdated: "2024-01-15 14:30:00",
      vibeScore: 85,
    },
    // ... more mock data
  ]
}

export async function uploadChatFile(file: File): Promise<{ success: boolean; fileId: string }> {
  // const formData = new FormData()
  // formData.append('file', file)
  // const response = await fetch('/api/upload-chats', {
  //   method: 'POST',
  //   body: formData,
  // })
  // return response.json()

  // Mock response for now
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() > 0.8) {
        reject(new Error("Upload failed"))
      } else {
        resolve({ success: true, fileId: Math.random().toString(36) })
      }
    }, 2000)
  })
}

export async function fetchVibeChartData(): Promise<VibeChartData[]> {
  // const response = await fetch('/api/vibe-chart-data')
  // return response.json()

  // Mock data for now
  return [
    { date: "2024-01-01", vibeScore: 65, positivity: 45, negativity: 20 },
    { date: "2024-01-02", vibeScore: 68, positivity: 48, negativity: 18 },
    // ... more mock data
  ]
}
