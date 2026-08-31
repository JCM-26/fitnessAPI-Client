<script setup>
import { reactive, ref } from 'vue'

const props = defineProps({
  workout: { type: Object, required: true },
  onToggle: { type: Function, required: true },
  onUpdate: { type: Function, required: true },
  onDelete: { type: Function, required: true },
})

const editing = ref(false)
const busy = ref(false)
const draft = reactive({ name: props.workout.name, duration: props.workout.duration })

function startEdit() {
  draft.name = props.workout.name
  draft.duration = props.workout.duration
  editing.value = true
}

function cancelEdit() {
  editing.value = false
}

async function saveEdit() {
  if (!draft.name || !draft.duration) return
  busy.value = true
  try {
    await props.onUpdate(props.workout._id, { name: draft.name, duration: draft.duration })
    editing.value = false
  } finally {
    busy.value = false
  }
}

async function handleToggle() {
  busy.value = true
  try {
    await props.onToggle(props.workout._id)
  } finally {
    busy.value = false
  }
}

async function handleDelete() {
  if (!confirm(`Delete "${props.workout.name}"? This can't be undone.`)) return
  busy.value = true
  try {
    await props.onDelete(props.workout._id)
  } finally {
    busy.value = false
  }
}

const isDone = () => props.workout.status === 'completed'
</script>

<template>
  <article class="entry card" :class="{ 'entry--done': isDone() }">
    <div v-if="!editing" class="entry__row">
      <button
        class="entry__check"
        :class="{ 'entry__check--done': isDone() }"
        :disabled="busy"
        :aria-label="isDone() ? 'Mark as pending' : 'Mark as completed'"
        @click="handleToggle"
      >
        <span v-if="isDone()">✓</span>
      </button>

      <div class="entry__body">
        <h3 class="entry__name" :class="{ 'entry__name--done': isDone() }">{{ workout.name }}</h3>
        <span class="entry__duration">{{ workout.duration }}</span>
      </div>

      <span class="stamp" :class="isDone() ? 'stamp--done' : 'stamp--pending'">
        {{ isDone() ? 'Done' : 'Pending' }}
      </span>

      <div class="entry__actions">
        <button class="btn btn-ghost btn-sm" :disabled="busy" @click="startEdit">Edit</button>
        <button class="btn btn-danger btn-sm" :disabled="busy" @click="handleDelete">Delete</button>
      </div>
    </div>

    <form v-else class="entry__edit" @submit.prevent="saveEdit">
      <input v-model="draft.name" type="text" placeholder="Workout name" required />
      <input v-model="draft.duration" type="text" placeholder="Duration, e.g. 45 mins" required />
      <div class="entry__edit-actions">
        <button type="submit" class="btn btn-primary btn-sm" :disabled="busy">Save</button>
        <button type="button" class="btn btn-ghost btn-sm" :disabled="busy" @click="cancelEdit">Cancel</button>
      </div>
    </form>
  </article>
</template>

<style scoped>
.entry {
  padding: 1rem 1.1rem;
  transition: border-color 0.15s ease;
}

.entry--done {
  border-color: var(--teal-dim);
}

.entry__row {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.entry__check {
  flex: none;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 2px solid var(--border);
  background: transparent;
  color: var(--bg);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  transition: border-color 0.15s ease, background-color 0.15s ease;
}

.entry__check--done {
  border-color: var(--teal);
  background: var(--teal);
  color: var(--text);
}

.entry__body {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.entry__name {
  font-family: var(--font-display);
  font-size: 1.05rem;
  text-transform: uppercase;
  letter-spacing: 0.02em;
  margin: 0;
  color: var(--text);
}

.entry__name--done {
  color: var(--text-dim);
  text-decoration: line-through;
  text-decoration-color: var(--teal);
}

.entry__duration {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--text-dim);
}

.stamp {
  flex: none;
  font-family: var(--font-mono);
  font-size: 0.68rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  padding: 0.3rem 0.6rem;
  border-radius: 2px;
  border: 1px dashed;
  transform: rotate(-3deg);
}

.stamp--pending {
  border-color: var(--accent);
  color: var(--accent);
}

.stamp--done {
  border-color: var(--teal);
  color: var(--teal);
  border-style: solid;
}

.entry__actions {
  flex: none;
  display: flex;
  gap: 0.5rem;
}

.entry__edit {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.entry__edit input {
  background: var(--bg);
  border: 1px solid var(--border);
  color: var(--text);
  padding: 0.55rem 0.7rem;
  border-radius: 3px;
  font-family: var(--font-body);
  font-size: 0.9rem;
  flex: 1;
  min-width: 140px;
}

.entry__edit input:focus {
  border-color: var(--accent);
}

.entry__edit-actions {
  display: flex;
  gap: 0.5rem;
  flex: none;
}

@media (max-width: 560px) {
  .entry__row {
    flex-wrap: wrap;
  }
  .entry__actions {
    width: 100%;
    justify-content: flex-end;
  }
}
</style>
