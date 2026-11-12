// All calls from React to the Express backend go through here
import auth from '../auth/auth-helper'

// In development Vite proxies /api and /auth to http://localhost:3000.
// For a deployed site set VITE_API_URL (e.g. https://my-api.onrender.com)
const BASE = import.meta.env.VITE_API_URL || ''

async function request(path, method = 'GET', body) {
  const headers = { Accept: 'application/json' }
  if (body) headers['Content-Type'] = 'application/json'
  const token = auth.getToken()
  if (token) headers.Authorization = 'Bearer ' + token

  const response = await fetch(BASE + path, {
    method,
    headers,
    credentials: 'include',
    body: body ? JSON.stringify(body) : undefined,
  })

  let data = {}
  try {
    data = await response.json()
  } catch {
    data = {}
  }
  if (!response.ok) {
    // token expired or invalid: sign the user out on the client
    if (response.status === 401 && token) auth.clearJWT()
    throw new Error(data.error || 'Request failed (' + response.status + ')')
  }
  return data
}

// Builds list / read / create / update / remove for one API resource
function resource(name) {
  const url = '/api/' + name
  return {
    list: () => request(url),
    read: (id) => request(url + '/' + id),
    create: (item) => request(url, 'POST', item),
    update: (id, item) => request(url + '/' + id, 'PUT', item),
    remove: (id) => request(url + '/' + id, 'DELETE'),
  }
}

export const projectApi = resource('projects')
export const qualificationApi = resource('qualifications')
export const contactApi = resource('contacts')
export const userApi = resource('users')

export const signin = (user) => request('/auth/signin', 'POST', user)
export const signup = (user) => request('/auth/signup', 'POST', user)
export const signout = () => request('/auth/signout')
