"use client"
import { ScatterChart, Scatter, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'

interface MonteCarloChartProps {
  data: number[][]
}

export default function MonteCarloChart({ data }: MonteCarloChartProps) {
  const chartData = data.map(point => ({
    x: point[0],
    y: point[1],
  }))

  return (
    <div className="w-full h-64 mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <ScatterChart margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
            <XAxis type="number" dataKey="x" name="Factor X" stroke="rgba(255, 255, 255, 0.4)" fontSize={12} />
            <YAxis type="number" dataKey="y" name="Factor Y" stroke="rgba(255, 255, 255, 0.4)" fontSize={12} />
            <Tooltip
                cursor={{ strokeDasharray: '3 3' }}
                contentStyle={{
                    backgroundColor: 'rgba(20, 20, 20, 0.8)',
                    borderColor: 'rgba(255, 255, 255, 0.2)',
                    color: '#fff',
                }}
            />
            <Scatter name="Simulations" data={chartData} fill="#8884d8" opacity={0.6} shape="circle" />
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  )
}