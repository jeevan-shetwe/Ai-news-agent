import axios from 'axios'

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api' })

// attach token automatically
api.interceptors.request.use((config) => {
	const token = localStorage.getItem('token')
	if (token) {
		config.headers = config.headers || {}
		config.headers.Authorization = `Bearer ${token}`
	}
	return config
})

// handle 401 globally
api.interceptors.response.use(
	res => res,
	err => {
		if (err.response && err.response.status === 401) {
			// simple handling: remove token and reload to show login
			localStorage.removeItem('token')
			// optional: redirect to login
			try { window.location.href = '/login' } catch(e){}
		}
		return Promise.reject(err)
	}
)

export default api
