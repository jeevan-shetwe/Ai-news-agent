import React, {useEffect, useState} from 'react'
import api from '../api'
import { useNavigate, useParams } from 'react-router-dom'

export default function EditPost(){
  const { id } = useParams()
  const [title,setTitle]=useState('')
  const [content,setContent]=useState('')
  const [category,setCategory]=useState('general')
  const [msg,setMsg]=useState('')
  const nav = useNavigate()

  useEffect(()=>{
    api.get(`/posts/${id}`).then(r=>{
      setTitle(r.data.title||'')
      setContent(r.data.content||'')
      setCategory(r.data.category||'general')
    }).catch(()=>{})
  },[id])

  const submit = async e=>{
    e.preventDefault()
    try{
      await api.put(`/posts/${id}`,{ title, content, category })
      nav('/')
    }catch(err){ setMsg(err?.response?.data?.message || 'Error updating post') }
  }

  return (
    <div className="max-w-xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">Edit Post</h2>
      <form onSubmit={submit} className="space-y-4">
        <input className="w-full border px-3 py-2 rounded" value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title" />
        <textarea className="w-full border px-3 py-2 rounded" value={content} onChange={e=>setContent(e.target.value)} placeholder="Content" rows={6} />
        <select className="border px-2 py-2 rounded" value={category} onChange={e=>setCategory(e.target.value)}>
          <option value="general">General</option>
          <option value="sports">Sports</option>
          <option value="politics">Politics</option>
          <option value="technology">Technology</option>
        </select>
        <div>
          <button className="bg-green-600 text-white px-4 py-2 rounded">Save</button>
        </div>
        <div className="text-sm text-red-600">{msg}</div>
      </form>
    </div>
  )
}
