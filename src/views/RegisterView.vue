<script setup>
import { reactive, ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { authActions } from '../store/auth'
import { notifySuccess, notifyError } from '../utils/notyf'

const router = useRouter()

const form = reactive({ firstName: '', lastName: '', email: '', password: '' })
const loading = ref(false)

async function handleSubmit() {
  if (!form.firstName || !form.lastName || !form.email || !form.password) {
    notifyError(null, 'Fill in every field to create an account.')
    return
  }
  loading.value = true
  try {
    await authActions.register({ ...form })
    notifySuccess('Account created. Log in to start logging workouts.')
    router.push({ name: 'login' })
  } catch (error) {
    notifyError(error, 'Could not create the account.')
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="auth">
    <section class="auth__pitch">
      <p class="eyebrow">Fitness API client</p>
      <h1 class="h-display auth__headline">Start<br />the<br />log.</h1>
      <p class="auth__sub">
        One account, every session. Register once and your workouts follow you in.
      </p>
    </section>

    <section class="auth__panel card">
      <p class="eyebrow">New account</p>
      <h2 class="h-display auth__title">Register</h2>

      <form @submit.prevent="handleSubmit">
        <div class="field-row">
          <div class="field">
            <label for="firstName">First name</label>
            <input id="firstName" v-model="form.firstName" type="text" autocomplete="given-name" placeholder="Ada" />
          </div>
          <div class="field">
            <label for="lastName">Last name</label>
            <input id="lastName" v-model="form.lastName" type="text" autocomplete="family-name" placeholder="Lovelace" />
          </div>
        </div>

        <div class="field">
          <label for="email">Email</label>
          <input id="email" v-model="form.email" type="email" autocomplete="email" placeholder="you@example.com" />
        </div>

        <div class="field">
          <label for="password">Password</label>
          <input
            id="password"
            v-model="form.password"
            type="password"
            autocomplete="new-password"
            placeholder="At least 6 characters"
          />
        </div>

        <button type="submit" class="btn btn-primary auth__submit" :disabled="loading">
          {{ loading ? 'Creating account\u2026' : 'Create account' }}
        </button>
      </form>

      <p class="auth__switch">
        Already registered?
        <RouterLink to="/login">Log in</RouterLink>
      </p>
    </section>
  </div>
</template>

<style scoped>
.auth {
  flex: 1;
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: 3rem;
  max-width: 1100px;
  width: 100%;
  margin: 0 auto;
  padding: 4rem 1.75rem;
  align-items: center;
}

.auth__pitch {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.auth__headline {
  font-size: clamp(2.4rem, 6vw, 4.2rem);
  line-height: 0.95;
  color: var(--accent);
}

.auth__sub {
  color: var(--text-dim);
  max-width: 34ch;
  line-height: 1.5;
}

.auth__panel {
  padding: 2.25rem;
}

.auth__title {
  font-size: 1.6rem;
  margin: 0.2rem 0 1.5rem;
}

.field-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.auth__submit {
  width: 100%;
  margin-top: 0.4rem;
}

.auth__switch {
  margin-top: 1.4rem;
  font-size: 0.85rem;
  color: var(--text-dim);
  text-align: center;
}

.auth__switch a {
  color: var(--accent);
  text-decoration: none;
  font-weight: 600;
}

.auth__switch a:hover {
  text-decoration: underline;
}

@media (max-width: 760px) {
  .auth {
    grid-template-columns: 1fr;
    padding: 2.5rem 1.25rem;
    gap: 2rem;
  }
  .field-row {
    grid-template-columns: 1fr;
  }
}
</style>
