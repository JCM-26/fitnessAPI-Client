import { reactive, readonly } from 'vue'
import http from '../api/http'

const TOKEN_KEY = 'ironlog_token'
const USER_KEY = 'ironlog_user'
const NAMES_KEY = 'ironlog_known_names'

const state = reactive({
  token: localStorage.getItem(TOKEN_KEY) || null,
  user: JSON.parse(localStorage.getItem(USER_KEY) || 'null'),
})

function persist() {
  if (state.token) {
    localStorage.setItem(TOKEN_KEY, state.token)
  } else {
    localStorage.removeItem(TOKEN_KEY)
  }
  if (state.user) {
    localStorage.setItem(USER_KEY, JSON.stringify(state.user))
  } else {
    localStorage.removeItem(USER_KEY)
  }
}

function rememberName(email, firstName) {
  const names = JSON.parse(localStorage.getItem(NAMES_KEY) || '{}')
  names[email] = firstName
  localStorage.setItem(NAMES_KEY, JSON.stringify(names))
}

function lookupName(email) {
  const names = JSON.parse(localStorage.getItem(NAMES_KEY) || '{}')
  return names[email] || null
}

async function register({ firstName, lastName, email, password }) {
  // The API rejects the request if an id field is present, so we only
  // ever send the fields it documents.
  await http.post('/users/register', { firstName, lastName, email, password })
  // The API has no "get profile" endpoint, so we keep a local note of the
  // first name to greet the user with after they log in.
  rememberName(email, firstName)
}

async function login({ email, password }) {
  const { data } = await http.post('/users/login', { email, password })
  state.token = data.access
  state.user = { email, firstName: lookupName(email) }
  persist()
}

function logout() {
  state.token = null
  state.user = null
  persist()
}

function isAuthenticated() {
  return !!state.token
}

export const authStore = readonly(state)
export const authActions = { register, login, logout, isAuthenticated }
