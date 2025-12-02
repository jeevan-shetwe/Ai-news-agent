import React from 'react'
import { Outlet, Link } from 'react-router-dom'

export default function App(){
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <header className="bg-white shadow">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="text-xl font-semibold">AI News</div>
          <nav className="space-x-4">
            <Link className="text-sm text-gray-600 hover:text-gray-900" to="/">Home</Link>
            <Link className="text-sm text-gray-600 hover:text-gray-900" to="/section/sports">Sports</Link>
            <Link className="text-sm text-gray-600 hover:text-gray-900" to="/section/politics">Politics</Link>
            <Link className="text-sm text-gray-600 hover:text-gray-900" to="/section/technology">Technology</Link>
            <Link className="text-sm text-gray-600 hover:text-gray-900" to="/login">Login</Link>
            <Link className="text-sm text-gray-600 hover:text-gray-900" to="/register">Register</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        <Outlet />
      </main>
    </div>
  )
}
