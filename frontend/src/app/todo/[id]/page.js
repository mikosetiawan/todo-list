"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function TodoDetail() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id;

  const [todo, setTodo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Check if id is valid before fetching
    if (!id || typeof id !== "string") {
      setError("Invalid or missing todo ID");
      setLoading(false);
      return;
    }

    const fetchTodo = async () => {
      try {
        const res = await fetch(`http://localhost:4000/api/todos/${id}`);
        if (!res.ok) {
          throw new Error(res.status === 404 ? "Todo not found" : "Failed to fetch");
        }
        const data = await res.json();
        setTodo(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTodo();
  }, [id]);

  if (loading) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-r from-blue-600/20 to-transparent rounded-full animate-pulse"></div>
          <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-l from-purple-600/20 to-transparent rounded-full animate-pulse delay-1000"></div>
        </div>
        
        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-8">
          <div className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl p-8 shadow-2xl text-center">
            <div className="animate-spin text-6xl mb-4">⏳</div>
            <p className="text-white text-xl font-light">Loading your task...</p>
          </div>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-r from-blue-600/20 to-transparent rounded-full animate-pulse"></div>
          <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-l from-purple-600/20 to-transparent rounded-full animate-pulse delay-1000"></div>
        </div>
        
        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-8">
          <div className="backdrop-blur-lg bg-white/10 border border-red-300/30 rounded-2xl p-8 shadow-2xl text-center max-w-md">
            <div className="text-6xl mb-4">❌</div>
            <h2 className="text-white text-2xl font-bold mb-4">Oops!</h2>
            <p className="text-red-200 text-lg mb-6">{error}</p>
            <button
              onClick={() => router.push("/")}
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-6 py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              ⬅ Back to Home
            </button>
          </div>
        </div>
      </main>
    );
  }

  if (!todo) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-r from-blue-600/20 to-transparent rounded-full animate-pulse"></div>
          <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-l from-purple-600/20 to-transparent rounded-full animate-pulse delay-1000"></div>
        </div>
        
        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-8">
          <div className="backdrop-blur-lg bg-white/10 border border-yellow-300/30 rounded-2xl p-8 shadow-2xl text-center max-w-md">
            <div className="text-6xl mb-4">⚠️</div>
            <h2 className="text-white text-2xl font-bold mb-4">Not Found</h2>
            <button
              onClick={() => router.push("/")}
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-6 py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              ⬅ Back to Home
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-r from-blue-600/20 to-transparent rounded-full animate-pulse"></div>
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-l from-purple-600/20 to-transparent rounded-full animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center p-8 min-h-screen">
        {/* Header */}
        <div className="text-center mb-10 mt-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent mb-4 drop-shadow-2xl">
            📌 Task Details
          </h1>
          <p className="text-white/70 text-lg font-light">Everything about this task</p>
        </div>

        {/* Todo Detail Card */}
        <div className="w-full max-w-2xl mb-8 animate-fadeIn">
          <div className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl p-8 shadow-2xl">
            {/* Status Badge */}
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center gap-3">
                <span className="text-3xl">
                  {todo.completed ? "✅" : "⏳"}
                </span>
                <span className={`px-4 py-2 rounded-full text-sm font-medium ${
                  todo.completed 
                    ? "bg-green-500/20 text-green-200 border border-green-400/30" 
                    : "bg-yellow-500/20 text-yellow-200 border border-yellow-400/30"
                }`}>
                  {todo.completed ? "Completed" : "Pending"}
                </span>
              </div>
              <div className="text-white/50 text-sm">
                ID: #{todo.id}
              </div>
            </div>

            {/* Title Section */}
            <div className="mb-8">
              <h3 className="text-white/60 text-sm font-medium mb-2 uppercase tracking-wider">Task Title</h3>
              <h2 className={`text-3xl font-bold mb-4 ${
                todo.completed 
                  ? "text-white/60 line-through" 
                  : "text-white"
              }`}>
                {todo.title}
              </h2>
            </div>

            {/* Metadata Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="backdrop-blur-sm bg-white/5 rounded-xl p-4 border border-white/10">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">🆔</span>
                  <h4 className="text-white/80 font-medium">Task ID</h4>
                </div>
                <p className="text-white text-lg font-mono">#{todo.id}</p>
              </div>

              <div className="backdrop-blur-sm bg-white/5 rounded-xl p-4 border border-white/10">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">📊</span>
                  <h4 className="text-white/80 font-medium">Status</h4>
                </div>
                <p className="text-white text-lg">
                  {todo.completed ? "Completed ✨" : "In Progress 🚀"}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => router.push("/")}
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center gap-2"
              >
                ⬅ Back to Home
              </button>
              
            
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out forwards;
        }
      `}</style>
    </main>
  );
}