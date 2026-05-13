export default function CoachPage() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      
      <div className="p-6 border-b border-zinc-800">
        <h1 className="text-3xl font-bold">
          AI Investing Coach
        </h1>
      </div>

      <div className="flex-1 p-6 space-y-4">
        
        <div className="bg-zinc-900 p-4 rounded-2xl max-w-xl">
          <p>
            Welcome back. Your portfolio risk is currently moderate.
          </p>
        </div>

      </div>

      <div className="p-6 border-t border-zinc-800 flex gap-4">
        <input
          type="text"
          placeholder="Ask your AI coach..."
          className="flex-1 bg-zinc-900 rounded-xl px-4 py-3 outline-none"
        />

        <button className="bg-green-500 hover:bg-green-600 px-6 rounded-xl font-semibold">
          Send
        </button>
      </div>

    </div>
  )
}