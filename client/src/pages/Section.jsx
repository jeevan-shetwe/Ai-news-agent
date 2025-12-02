import React, {useEffect, useState} from 'react'
import { useParams } from 'react-router-dom'
import api from '../api'

export default function Section(){
  const { category } = useParams()
  const [posts,setPosts] = useState([])
  useEffect(()=>{
    // Prefer external news endpoint; fall back to local posts if external returns local source.
    api.get(`/external-news?category=${category}`).then(r=>{
      if (r.data && r.data.articles) {
        setPosts(r.data.articles.map((a,idx)=>({ _id: a.url || `local-${idx}`, title: a.title, content: a.content, author: { name: a.source }, category, createdAt: a.publishedAt })))
      } else {
        setPosts([])
      }
    }).catch(()=>{
      // fallback to internal posts endpoint
      api.get(`/posts?category=${category}`).then(r=>setPosts(r.data)).catch(()=>setPosts([]))
    })
  },[category])
  return (
    <div>
      <h2 className="text-2xl font-bold capitalize mb-4">{category}</h2>
      <div className="grid gap-4">
        {posts.length===0 && <div className="text-gray-500">No posts in this section yet.</div>}
        {posts.map(p=> (
          <article key={p._id} className="bg-white p-4 rounded shadow">
            <h3 className="text-xl font-semibold">{p.title}</h3>
            <p className="text-sm text-gray-700 mt-2">{p.content}</p>
            <div className="mt-3 text-xs text-gray-500">{p.author?.name || 'Author'} • {new Date(p.createdAt).toLocaleString()}</div>
          </article>
        ))}
      </div>
    </div>
  )
}
