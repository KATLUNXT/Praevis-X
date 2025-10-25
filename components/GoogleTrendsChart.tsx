"use client"
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'

interface GoogleTrendsChartProps {
  data: number[]
}

export default function GoogleTrendsChart({ data }: GoogleTrendsChartProps) {
  const chartData = data.map((value, index) => ({
    month: `Month ${index + 1}`,
    interest: value,
  }))

  return (
    <div className="w-full h-64 mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
          <XAxis dataKey="month" stroke="rgba(255, 255, 255, 0.4)" fontSize={12} />
          <YAxis stroke="rgba(255, 255, 255, 0.4)" fontSize={12} />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(20, 20, 20, 0.8)',
              borderColor: 'rgba(255, 255, 255, 0.2)',
              color: '#fff',
            }}
          />
          <Line type="monotone" dataKey="interest" stroke="#8884d8" strokeWidth={2} dot={{ r: 4 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}