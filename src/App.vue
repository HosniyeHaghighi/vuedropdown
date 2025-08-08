<template>
  <div id="app">
    <div class="container">
      <h1>Dropdown</h1>

      <div class="demo-section">
        <h2>Users Dropdown</h2>
        <SmartDropdown
          :options="users"
          v-model="selectedUser"
          v-model:search="userSearchQuery"
          :placeholder="usersLoading && users.length === 0 ? 'Loading...' : 'Select or Search Users...'"
          :disabled="usersLoading || !!usersError"
          :loading="usersLoading"
          searchSize="sm"
        />
        <p v-if="usersError" class="api-error">{{ usersError }}</p>
      </div>

      <div class="spacer"></div>

      <div class="demo-section">
        <h2>Todos Dropdown</h2>
        <SmartDropdown
          :options="todos"
          v-model="selectedTodo"
          v-model:search="todoSearchQuery"
          :placeholder="usersLoading && users.length === 0 ? 'Loading...' : 'Select or Search Todoes...'"
          :disabled="todosLoading || !!todosError"
          :loading="todosLoading"
        />
        <p v-if="todosError" class="api-error">{{ todosError }}</p>
      </div>

      <div class="spacer"></div>

      <div class="demo-section">
        <h2>Photos Dropdown</h2>
        <SmartDropdown
          :options="photos"
          v-model="selectedPhoto"
          v-model:search="photoSearchQuery"
          :placeholder="usersLoading && users.length === 0 ? 'Loading...' : 'Select or Search Photoes...'"
          :disabled="photosLoading || !!photosError"
          :loading="photosLoading"
          searchSize="lg"
        />
        <p v-if="photosError" class="api-error">{{ photosError }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import SmartDropdown from './components/SmartDropdown.vue';
import { useFetchUsers, useFetchTodos, useFetchPhotos } from './composable/useApi.ts';



const { data: users, loading: usersLoading, error: usersError ,selected: selectedUser,searchQuery: userSearchQuery } = useFetchUsers();
const { data: todos, loading: todosLoading, error: todosError,selected: selectedTodo,searchQuery: todoSearchQuery } = useFetchTodos();
const { data: photos, loading: photosLoading, error: photosError,selected: selectedPhoto,searchQuery: photoSearchQuery } = useFetchPhotos();
</script>

<style>
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

#app {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
  padding: 20px;
  direction: rtl;
}

.container {
  max-width: 800px;
  margin: 0 auto;
  background: white;
  border-radius: 12px;
  padding: 30px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

h1 {
  text-align: center;
  color: #333;
  margin-bottom: 40px;
  font-size: 2rem;
}

.demo-section {
  margin: 40px 0;
  padding: 20px;
  border: 2px dashed #e0e0e0;
  border-radius: 8px;
  background: #fafafa;
}

.demo-section h2 {
  color: #555;
  margin-bottom: 20px;
  font-size: 1.2rem;
}

.spacer {
  height: 300px;
  background: linear-gradient(45deg, #f0f0f0 25%, transparent 25%),
              linear-gradient(-45deg, #f0f0f0 25%, transparent 25%),
              linear-gradient(45deg, transparent 75%, #f0f0f0 75%),
              linear-gradient(-45deg, transparent 75%, #f0f0f0 75%);
  background-size: 20px 20px;
  background-position: 0 0, 0 10px, 10px -10px, -10px 0px;
  border-radius: 8px;
  margin: 20px 0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #999;
  font-size: 1.1rem;
}

.spacer::before {
  content:"";
}

.result {
  margin-top: 40px;
  padding: 20px;
  background: #e8f5e8;
  border: 2px solid #4caf50;
  border-radius: 8px;
  text-align: center;
}

.result h3 {
  color: #2e7d32;
  margin-bottom: 10px;
}

.result p {
  color: #1b5e20;
  font-weight: bold;
  font-size: 1.1rem;
}

@media (max-width: 768px) {
  .container {
    padding: 20px;
    margin: 10px;
  }

  .spacer {
    height: 200px;
  }

  h1 {
    font-size: 1.5rem;
  }

  .api-error {
  color: #ef4444;
  margin-bottom: 10px;
  font-weight: 500;
  }
}
</style>


