"use client"

// Mock data - replace with API call
const heatmapData = [
  { team: "Engineering", day: "Mon", emotion: "Focused", intensity: 85, color: "bg-blue-500" },
  { team: "Engineering", day: "Tue", emotion: "Stressed", intensity: 65, color: "bg-red-400" },
  { team: "Engineering", day: "Wed", emotion: "Happy", intensity: 90, color: "bg-green-500" },
  { team: "Engineering", day: "Thu", emotion: "Neutral", intensity: 70, color: "bg-gray-400" },
  { team: "Engineering", day: "Fri", emotion: "Excited", intensity: 95, color: "bg-yellow-500" },

  { team: "Design", day: "Mon", emotion: "Creative", intensity: 88, color: "bg-purple-500" },
  { team: "Design", day: "Tue", emotion: "Happy", intensity: 92, color: "bg-green-500" },
  { team: "Design", day: "Wed", emotion: "Focused", intensity: 80, color: "bg-blue-500" },
  { team: "Design", day: "Thu", emotion: "Inspired", intensity: 85, color: "bg-pink-500" },
  { team: "Design", day: "Fri", emotion: "Relaxed", intensity: 75, color: "bg-teal-500" },

  { team: "Marketing", day: "Mon", emotion: "Energetic", intensity: 90, color: "bg-orange-500" },
  { team: "Marketing", day: "Tue", emotion: "Confident", intensity: 85, color: "bg-indigo-500" },
  { team: "Marketing", day: "Wed", emotion: "Busy", intensity: 78, color: "bg-yellow-600" },
  { team: "Marketing", day: "Thu", emotion: "Happy", intensity: 88, color: "bg-green-500" },
  { team: "Marketing", day: "Fri", emotion: "Satisfied", intensity: 82, color: "bg-emerald-500" },

  { team: "Sales", day: "Mon", emotion: "Motivated", intensity: 92, color: "bg-cyan-500" },
  { team: "Sales", day: "Tue", emotion: "Determined", intensity: 87, color: "bg-blue-600" },
  { team: "Sales", day: "Wed", emotion: "Pressured", intensity: 60, color: "bg-red-500" },
  { team: "Sales", day: "Thu", emotion: "Optimistic", intensity: 85, color: "bg-green-400" },
  { team: "Sales", day: "Fri", emotion: "Accomplished", intensity: 95, color: "bg-emerald-600" },
]

const teams = ["Engineering", "Design", "Marketing", "Sales"]
const days = ["Mon", "Tue", "Wed", "Thu", "Fri"]

export function EmotionHeatmap() {
  const getDataForCell = (team: string, day: string) => {
    return heatmapData.find((d) => d.team === team && d.day === day)
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-6 gap-2">
        <div></div>
        {days.map((day) => (
          <div key={day} className="text-center text-sm font-medium text-muted-foreground">
            {day}
          </div>
        ))}

        {teams.map((team) => (
          <>
            <div key={team} className="text-sm font-medium text-muted-foreground py-2">
              {team}
            </div>
            {days.map((day) => {
              const data = getDataForCell(team, day)
              return (
                <div
                  key={`${team}-${day}`}
                  className={`h-16 rounded-lg flex items-center justify-center relative group cursor-pointer transition-all hover:scale-105 ${data?.color || "bg-muted"}`}
                  style={{ opacity: data ? data.intensity / 100 : 0.3 }}
                >
                  {data && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-xs font-medium">
                      <span className="truncate px-1">{data.emotion}</span>
                      <span className="text-xs opacity-75">{data.intensity}%</span>
                    </div>
                  )}

                  {/* Tooltip on hover */}
                  {data && (
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-black text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity z-10 whitespace-nowrap">
                      {team} - {day}: {data.emotion} ({data.intensity}%)
                    </div>
                  )}
                </div>
              )
            })}
          </>
        ))}
      </div>

      <div className="flex items-center gap-4 text-sm text-muted-foreground">
        <span>Intensity:</span>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-muted rounded opacity-30"></div>
          <span>Low</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-primary rounded opacity-60"></div>
          <span>Medium</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-primary rounded"></div>
          <span>High</span>
        </div>
      </div>
    </div>
  )
}
