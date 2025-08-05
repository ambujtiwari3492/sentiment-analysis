"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Filter, RefreshCw } from "lucide-react"

// Mock data - replace with API call to GET /api/team-vibes
const teamsData = [
  {
    id: 1,
    name: "Engineering Team",
    currentVibe: "Positive",
    topEmotions: ["Focused", "Determined", "Satisfied"],
    lastUpdated: "2024-01-15 14:30:00",
    vibeScore: 85,
  },
  {
    id: 2,
    name: "Design Team",
    currentVibe: "Positive",
    topEmotions: ["Creative", "Inspired", "Happy"],
    lastUpdated: "2024-01-15 14:25:00",
    vibeScore: 92,
  },
  {
    id: 3,
    name: "Marketing Team",
    currentVibe: "Neutral",
    topEmotions: ["Busy", "Energetic", "Confident"],
    lastUpdated: "2024-01-15 14:20:00",
    vibeScore: 78,
  },
  {
    id: 4,
    name: "Sales Team",
    currentVibe: "Positive",
    topEmotions: ["Motivated", "Optimistic", "Accomplished"],
    lastUpdated: "2024-01-15 14:15:00",
    vibeScore: 88,
  },
  {
    id: 5,
    name: "Support Team",
    currentVibe: "Negative",
    topEmotions: ["Stressed", "Overwhelmed", "Tired"],
    lastUpdated: "2024-01-15 14:10:00",
    vibeScore: 45,
  },
  {
    id: 6,
    name: "HR Team",
    currentVibe: "Neutral",
    topEmotions: ["Professional", "Calm", "Focused"],
    lastUpdated: "2024-01-15 14:05:00",
    vibeScore: 72,
  },
]

const getVibeBadgeVariant = (vibe: string) => {
  switch (vibe) {
    case "Positive":
      return "default"
    case "Negative":
      return "destructive"
    default:
      return "secondary"
  }
}

const getVibeColor = (vibe: string) => {
  switch (vibe) {
    case "Positive":
      return "text-green-500"
    case "Negative":
      return "text-red-500"
    default:
      return "text-yellow-500"
  }
}

export function TeamVibesPage() {
  const [filter, setFilter] = useState<string>("all")
  const [isLoading, setIsLoading] = useState(false)

  const filteredTeams = teamsData.filter((team) => {
    if (filter === "all") return true
    return team.currentVibe.toLowerCase() === filter.toLowerCase()
  })

  const handleRefresh = async () => {
    setIsLoading(true)
    // TODO: Replace with actual API call
    // await fetchTeamVibes()
    setTimeout(() => setIsLoading(false), 1000)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Team Vibes</h1>
          <p className="text-muted-foreground">Monitor sentiment and emotional trends across all teams</p>
        </div>
        <Button onClick={handleRefresh} disabled={isLoading}>
          <RefreshCw className={`mr-2 h-4 w-4 ${isLoading ? "animate-spin" : ""}`} />
          Refresh
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Team Overview</CardTitle>
              <CardDescription>Current sentiment status for all teams</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <Select value={filter} onValueChange={setFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by vibe" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Teams</SelectItem>
                  <SelectItem value="positive">Positive</SelectItem>
                  <SelectItem value="neutral">Neutral</SelectItem>
                  <SelectItem value="negative">Negative</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Team Name</TableHead>
                <TableHead>Current Vibe</TableHead>
                <TableHead>Score</TableHead>
                <TableHead>Top Emotions</TableHead>
                <TableHead>Last Updated</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTeams.map((team) => (
                <TableRow key={team.id} className="hover:bg-muted/50">
                  <TableCell className="font-medium">{team.name}</TableCell>
                  <TableCell>
                    <Badge variant={getVibeBadgeVariant(team.currentVibe)}>{team.currentVibe}</Badge>
                  </TableCell>
                  <TableCell>
                    <span className={`font-semibold ${getVibeColor(team.currentVibe)}`}>{team.vibeScore}%</span>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {team.topEmotions.map((emotion, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {emotion}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{new Date(team.lastUpdated).toLocaleString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {filteredTeams.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">No teams found matching the selected filter.</div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
