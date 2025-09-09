"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function Home() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState("");

  const fetchTodos = async () => {
    const res = await fetch("http://localhost:4000/api/todos");
    const data = await res.json();
    setTodos(data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async () => {
    if (!title) return;
    await fetch("http://localhost:4000/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    setTitle("");
    fetchTodos();
  };

  const toggleTodo = async (todo) => {
    await fetch(`http://localhost:4000/api/todos/${todo.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: todo.title, completed: todo.completed ? 0 : 1 }),
    });
    fetchTodos();
  };

  const deleteTodo = async (id) => {
    await fetch(`http://localhost:4000/api/todos/${id}`, { method: "DELETE" });
    fetchTodos();
  };

  const saveEdit = async (id) => {
    await fetch(`http://localhost:4000/api/todos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: editingTitle, completed: 0 }),
    });
    setEditingId(null);
    setEditingTitle("");
    fetchTodos();
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-r from-blue-600/20 to-transparent rounded-full animate-pulse"></div>
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-l from-purple-600/20 to-transparent rounded-full animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 flex min-h-screen flex-col items-center p-8">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent mb-4 drop-shadow-2xl">
            ✨ TaskFlow
          </h1>
          <p className="text-white/70 text-lg font-light">Organize your life, one task at a time</p>
        </div>

        {/* Input Section */}
        <div className="w-full max-w-md mb-8">
          <div className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl p-6 shadow-2xl">
            <div className="flex gap-3">
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="What needs to be done?"
                className="flex-1 bg-white/20 border border-white/30 text-white placeholder-white/60 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400/50 focus:border-blue-400/50 transition-all duration-300 backdrop-blur-sm"
              />
              <button
                onClick={addTodo}
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-6 py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Add
              </button>
            </div>
          </div>
        </div>

        {/* Todo List */}
        <div className="w-full max-w-md space-y-3">
          {todos.map((todo, index) => (
            <div
              key={todo.id}
              className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-102 animate-fadeIn"
              style={{
                animationDelay: `${index * 0.1}s`
              }}
            >
              {editingId === todo.id ? (
                <div className="p-4">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={editingTitle}
                      onChange={(e) => setEditingTitle(e.target.value)}
                      className="flex-1 bg-white/20 border border-white/30 text-white placeholder-white/60 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400/50 transition-all duration-300"
                    />
                    <button
                      onClick={() => saveEdit(todo.id)}
                      className="bg-green-500 hover:bg-green-600 text-white px-3 py-2 rounded-lg transition-all duration-200 transform hover:scale-105"
                    >
                      💾
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      className="bg-gray-500 hover:bg-gray-600 text-white px-3 py-2 rounded-lg transition-all duration-200 transform hover:scale-105"
                    >
                      ❌
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-4">
                  <div className="flex justify-between items-center">
                    <span
                      onClick={() => toggleTodo(todo)}
                      className={`cursor-pointer flex-1 text-lg transition-all duration-300 ${
                        todo.completed 
                          ? "line-through text-white/50 scale-95" 
                          : "text-white hover:text-blue-200"
                      }`}
                    >
                      {todo.completed ? "✅" : "⏳"} {todo.title}
                    </span>
                    <div className="flex gap-2 ml-4">
                      <Link 
                        href={`/todo/${todo.id}`} 
                        className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 transform hover:scale-105 shadow-md"
                      >
                        👁️
                      </Link>
                      <button
                        onClick={() => {
                          setEditingId(todo.id);
                          setEditingTitle(todo.title);
                        }}
                        className="bg-gradient-to-r from-blue-400 to-cyan-500 hover:from-blue-500 hover:to-cyan-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 transform hover:scale-105 shadow-md"
                      >
                        ✏️
                      </button>
                      <button
                        onClick={() => deleteTodo(todo.id)}
                        className="bg-gradient-to-r from-red-400 to-pink-500 hover:from-red-500 hover:to-pink-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 transform hover:scale-105 shadow-md"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
          
          {todos.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🌟</div>
              <p className="text-white/60 text-lg">No tasks yet. Add one above!</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <p className="text-white/40 text-sm">
            Made with ❤️ mikodev
          </p>
        </div>
      </div>

      <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }
        
        .hover\\:scale-102:hover {
          transform: scale(1.02);
        }
      `}</style>
    </main>
  );
}