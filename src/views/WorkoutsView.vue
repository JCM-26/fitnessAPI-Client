<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import * as workoutsApi from '../api/workouts'
import WorkoutCard from '../components/WorkoutCard.vue'
import { notifySuccess, notifyError } from '../utils/notyf'

const workouts = ref([])
const loading = ref(true)
const submitting = ref(false)
const form = reactive({ name: '', duration: '' })

const pendingCount = computed(() => workouts.value.filter((w) => w.status !== 'completed').length)
const doneCount = computed(() => workouts.value.filter((w) => w.status === 'completed').length)

async function loadWorkouts() {
  loading.value = true
  try {
    workouts.value = await workoutsApi.getMyWorkouts()
  } catch (error) {
    notifyError(error, 'Could not load your workouts.')
  } finally {
    loading.value = false
  }
}

async function handleAdd() {
  if (!form.name || !form.duration) {
    notifyError(null, 'Give the workout a name and a duration.')
    return
  }
  submitting.value = true
  try {
    const created = await workoutsApi.addWorkout({ name: form.name, duration: form.duration })
    workouts.value.unshift(created)
    form.name = ''
    form.duration = ''
    notifySuccess('Workout logged.')
  } catch (error) {
    notifyError(error, 'Could not add that workout.')
  } finally {
    submitting.value = false
  }
}

async function handleToggle(id) {
  try {
    const updated = await workoutsApi.toggleWorkoutStatus(id)
    const index = workouts.value.findIndex((w) => w._id === id)
    if (index !== -1) workouts.value[index] = { ...workouts.value[index], ...updated }
    notifySuccess(updated.status === 'completed' ? 'Marked as done.' : 'Back to pending.')
  } catch (error) {
    notifyError(error, 'Could not update the status.')
  }
}

async function handleUpdate(id, payload) {
  try {
    const updated = await workoutsApi.updateWorkout(id, payload)
    const index = workouts.value.findIndex((w) => w._id === id)
    if (index !== -1) workouts.value[index] = { ...workouts.value[index], ...updated }
    notifySuccess('Workout updated.')
  } catch (error) {
    notifyError(error, 'Could not save the changes.')
  }
}

async function handleDelete(id) {
  try {
    await workoutsApi.deleteWorkout(id)
    workouts.value = workouts.value.filter((w) => w._id !== id)
    notifySuccess('Workout deleted.')
  } catch (error) {
    notifyError(error, 'Could not delete the workout.')
  }
}

onMounted(loadWorkouts)
</script>

<template>
  <div class="dashboard">
    <header class="dashboard__header">
      <div>
        <p class="eyebrow">Session log</p>
        <h1 class="h-display dashboard__title">Your workouts</h1>
      </div>
      <div class="dashboard__tally">
        <div class="tally-item">
          <span class="tally-item__value">{{ pendingCount }}</span>
          <span class="tally-item__label">Pending</span>
        </div>
        <div class="tally-item">
          <span class="tally-item__value tally-item__value--done">{{ doneCount }}</span>
          <span class="tally-item__label">Done</span>
        </div>
      </div>
    </header>

    <form class="add-form card" @submit.prevent="handleAdd">
      <div class="add-form__fields">
        <div class="field">
          <label for="name">Workout</label>
          <input id="name" v-model="form.name" type="text" placeholder="Leg day" />
        </div>
        <div class="field">
          <label for="duration">Duration</label>
          <input id="duration" v-model="form.duration" type="text" placeholder="45 mins" />
        </div>
      </div>
      <button type="submit" class="btn btn-primary" :disabled="submitting">
        {{ submitting ? 'Logging\u2026' : '+ Log workout' }}
      </button>
    </form>

    <section class="list">
      <p v-if="loading" class="state-note">Loading your log\u2026</p>
      <p v-else-if="workouts.length === 0" class="state-note">
        Nothing logged yet. Add your first workout above to start the streak.
      </p>
      <WorkoutCard
        v-for="workout in workouts"
        :key="workout._id"
        :workout="workout"
        :on-toggle="handleToggle"
        :on-update="handleUpdate"
        :on-delete="handleDelete"
      />
    </section>
  </div>
</template>

<style scoped>
.dashboard {
  flex: 1;
  width: 100%;
  max-width: 780px;
  margin: 0 auto;
  padding: 2.5rem 1.5rem 4rem;
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

.dashboard__header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.dashboard__title {
  font-size: 2rem;
  margin-top: 0.25rem;
}

.dashboard__tally {
  display: flex;
  gap: 1.5rem;
}

.tally-item {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.tally-item__value {
  font-family: var(--font-mono);
  font-size: 1.6rem;
  font-weight: 700;
  color: var(--accent);
  line-height: 1;
}

.tally-item__value--done {
  color: var(--teal);
}

.tally-item__label {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--text-dim);
  margin-top: 0.2rem;
}

.add-form {
  padding: 1.5rem;
  display: flex;
  align-items: flex-end;
  gap: 1.25rem;
  flex-wrap: wrap;
}

.add-form__fields {
  display: flex;
  gap: 1rem;
  flex: 1;
  min-width: 260px;
}

.add-form__fields .field {
  flex: 1;
  margin-bottom: 0;
}

.list {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.state-note {
  color: var(--text-dim);
  font-size: 0.9rem;
  padding: 1.5rem 0;
  text-align: center;
}

@media (max-width: 560px) {
  .add-form__fields {
    flex-direction: column;
    width: 100%;
  }
  .add-form {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>
