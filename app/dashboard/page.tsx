export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-4xl font-bold mb-8">
        Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="bg-zinc-900 p-6 rounded-2xl">
          <h2 className="text-zinc-400 mb-2">Portfolio Value</h2>
          <p className="text-3xl font-bold">$12,450</p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-2xl">
          <h2 className="text-zinc-400 mb-2">Risk Score</h2>
          <p className="text-3xl font-bold">7/10</p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-2xl">
          <h2 className="text-zinc-400 mb-2">Diversification</h2>
          <p className="text-3xl font-bold">68%</p>
        </div>

      </div>
    </div>
  )
}