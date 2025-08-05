"use client"

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { type ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

// Mock data - replace with API call to GET /api/dashboard-metrics
const chartData = [
  { date: "2024-01-01", vibeScore: 65, positivity: 45, negativity: 20 },
  { date: "2024-01-02", vibeScore: 68, positivity: 48, negativity: 18 },
  { date: "2024-01-03", vibeScore: 72, positivity: 52, negativity: 16 },
  { date: "2024-01-04", vibeScore: 70, positivity: 50, negativity: 18 },
  { date: "2024-01-05", vibeScore: 75, positivity: 55, negativity: 15 },
  { date: "2024-01-06", vibeScore: 78, positivity: 58, negativity: 12 },
  { date: "2024-01-07", vibeScore: 82, positivity: 62, negativity: 10 },
  { date: "2024-01-08", vibeScore: 79, positivity: 59, negativity: 13 },
  { date: "2024-01-09", vibeScore: 85, positivity: 65, negativity: 8 },
  { date: "2024-01-10", vibeScore: 88, positivity: 68, negativity: 7 },
  { date: "2024-01-11", vibeScore: 84, positivity: 64, negativity: 9 },
  { date: "2024-01-12", vibeScore: 87, positivity: 67, negativity: 8 },
  { date: "2024-01-13", vibeScore: 90, positivity: 70, negativity: 5 },
  { date: "2024-01-14", vibeScore: 86, positivity: 66, negativity: 8 },
]

const chartConfig = {
  vibeScore: {
    label: "Vibe Score",
    color: "hsl(var(--chart-1))",
  },
  positivity: {
    label: "Positivity",
    color: "hsl(var(--chart-2))",
  },
  negativity: {
    label: "Negativity",
    color: "hsl(var(--chart-3))",
  },
} satisfies ChartConfig

export function VibeChart() {
  return (
    <ChartContainer config={chartConfig} className="h-[400px]">
      <AreaChart
        accessibilityLayer
        data={chartData}
        margin={{
          left: 12,
          right: 12,
          top: 12,
          bottom: 12,
        }}
      >
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="date"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value) => {
            const date = new Date(value)
            return date.toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })
          }}
        />
        <YAxis tickLine={false} axisLine={false} tickMargin={8} domain={[0, 100]} />
        <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
        <Area
          dataKey="negativity"
          type="natural"
          fill="var(--color-negativity)"
          fillOpacity={0.4}
          stroke="var(--color-negativity)"
          stackId="a"
        />
        <Area
          dataKey="positivity"
          type="natural"
          fill="var(--color-positivity)"
          fillOpacity={0.4}
          stroke="var(--color-positivity)"
          stackId="a"
        />
        <Area
          dataKey="vibeScore"
          type="natural"
          fill="var(--color-vibeScore)"
          fillOpacity={0.4}
          stroke="var(--color-vibeScore)"
          strokeWidth={2}
        />
      </AreaChart>
    </ChartContainer>
  )
}
