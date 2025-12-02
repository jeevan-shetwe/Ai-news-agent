import React, {useState} from 'react'
import api from '../api'

export default function Login(){
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [msg,setMsg]=useState('')
  const [errObj,setErrObj]=useState(null)
  const submit=async e=>{
    e.preventDefault()
    try{
      const res=await api.post('/auth/login',{email,password})
      localStorage.setItem('token', res.data.token)
      setMsg('Logged in')
      setErrObj(null)
    }catch(err){ 
      setMsg(err?.response?.data?.message || 'Error')
      setErrObj(err?.response?.data || err)
    }
  }
  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={submit}>
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" />
        <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" />
        <button>Login</button>
      </form>
      <div className="text-sm text-red-600">{msg}</div>
      {errObj && errDisplay(errObj)}
    </div>
  )
}

function errDisplay(err){
  try{
    const data = err?.response?.data || err
    if (!data) return null
    if (data.errors) return (
      <ul className="text-sm text-red-600 mt-2">
        {data.errors.map((e,i)=>(<li key={i}>{e.msg}</li>))}
      </ul>
    )
    if (data.message) return <div className="text-sm text-red-600 mt-2">{data.message}</div>
    return <pre className="text-xs text-red-600 mt-2">{JSON.stringify(data, null, 2)}</pre>
  }catch(e){ /* ignore */ }
  return null
}
