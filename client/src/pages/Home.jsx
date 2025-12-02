import React, {useEffect, useState} from 'react'
import api from '../api'

export default function Home(){
  const [posts, setPosts] = useState([])
  useEffect(()=>{api.get('/posts').then(r=>setPosts(r.data)).catch(()=>{})},[])
  return (
    <div>
      <section className="mb-8">
        <h2 className="text-2xl font-bold">Top Stories</h2>
        <p className="text-sm text-gray-600">Latest AI news across categories.</p>
      </section>

      <section className="grid md:grid-cols-3 gap-4">
        <a className="block p-6 bg-white rounded shadow hover:shadow-md" href="/section/sports">
          <h3 className="text-lg font-semibold">Sports</h3>
          <p className="text-sm text-gray-600">AI-driven analytics and sports tech.</p>
        </a>
        <a className="block p-6 bg-white rounded shadow hover:shadow-md" href="/section/politics">
          <h3 className="text-lg font-semibold">Politics</h3>
          <p className="text-sm text-gray-600">Data, forecasting and policy analysis.</p>
        </a>
        <a className="block p-6 bg-white rounded shadow hover:shadow-md" href="/section/technology">
          <h3 className="text-lg font-semibold">Technology</h3>
          <p className="text-sm text-gray-600">AI research and industry developments.</p>
        </a>
      </section>

      <section className="mt-8">
        <h3 className="text-xl font-semibold mb-4">Recent</h3>
        <div className="space-y-4">
          {localStorage.getItem('token') && (
            <div className="mb-4">
              <a className="inline-block bg-blue-600 text-white px-3 py-2 rounded" href="/posts/create">Create New Post</a>
            </div>
          )}
          {posts.map(p=> (
            <article key={p._id} className="bg-white p-4 rounded shadow">
              <h4 className="text-lg font-semibold">{p.title}</h4>
              <p className="text-sm text-gray-700 mt-2">{p.content}</p>
              <div className="mt-2 text-xs text-gray-500">{p.category} • {p.author?.name || 'Author'}</div>
              {localStorage.getItem('token') && (
                <div className="mt-2">
                  <a className="text-sm text-indigo-600 hover:underline" href={`/posts/${p._id}/edit`}>Edit</a>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
