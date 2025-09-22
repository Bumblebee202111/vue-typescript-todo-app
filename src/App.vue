<script setup lang="ts">

import TodoForm from '@/components/TodoForm.vue'
import TodoList from '@/components/TodoList.vue'
</script>

<template>
  <main>
    <h1>My To-Do App</h1>
    <TodoForm/>
    <TodoList/>
  </main>
</template>

<style scoped>
main {
  max-width: 768px;
  margin: 2rem auto;
  padding: 1rem;
  font-family: sans-serif;
}

h1 {
  text-align: center;
  margin-bottom: 2rem;
  color: #333;
}
</style>
