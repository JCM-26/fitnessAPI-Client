import http from './http'

export function getMyWorkouts() {
  return http.get('/workouts/getMyWorkouts').then((res) => res.data)
}

export function addWorkout({ name, duration }) {
  return http.post('/workouts/addWorkout', { name, duration }).then((res) => res.data)
}

export function updateWorkout(id, { name, duration }) {
  return http.patch(`/workouts/updateWorkout/${id}`, { name, duration }).then((res) => res.data)
}

export function deleteWorkout(id) {
  return http.delete(`/workouts/deleteWorkout/${id}`).then((res) => res.data)
}

export function toggleWorkoutStatus(id) {
  return http.patch(`/workouts/completeWorkoutStatus/${id}`).then((res) => res.data)
}
