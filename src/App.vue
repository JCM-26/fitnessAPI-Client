<script setup>
import { useRouter } from 'vue-router'
import { authStore, authActions } from './store/auth'
import { notifySuccess } from './utils/notyf'

const router = useRouter()

function handleLogout() {
  authActions.logout()
  notifySuccess('Logged out. See you next session.')
  router.push({ name: 'login' })
}
</script>

<template>
  <div class="shell">
    <header class="topbar">
      <div class="topbar__brand">
        <span class="topbar__mark">◈</span>
        <span class="h-display topbar__title">Iron Log</span>
      </div>

      <div v-if="authActions.isAuthenticated()" class="topbar__user">
        <span class="topbar__greeting">
          {{ authStore.user?.firstName ? `Hey, ${authStore.user.firstName}` : authStore.user?.email }}
        </span>
        <button class="btn btn-ghost btn-sm" @click="handleLogout">Log out</button>
      </div>
    </header>

    <main class="content">
      <router-view />
    </main>
  </div>
</template>

<style scoped>
.shell {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.1rem 1.75rem;
  border-bottom: 1px solid var(--border);
  background: linear-gradient(180deg, #1a1712 0%, rgba(20, 18, 15, 0) 100%);
}

.topbar__brand {
  display: flex;
  align-items: center;
  gap: 0.55rem;
}

.topbar__mark {
  color: var(--accent);
  font-size: 1.1rem;
}

.topbar__title {
  font-size: 1.25rem;
  letter-spacing: 0.06em;
}

.topbar__user {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.topbar__greeting {
  font-family: var(--font-mono);
  font-size: 0.82rem;
  color: var(--text-dim);
}

.content {
  flex: 1;
  display: flex;
  flex-direction: column;
}
</style>
