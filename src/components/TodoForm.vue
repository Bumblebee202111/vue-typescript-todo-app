<script lang="ts" setup>
import { useTodoStore } from '@/stores/todoStore.ts'
import { ref } from 'vue'

const todoStore = useTodoStore()
const newTodoText = ref('')

function handleSubmit() {
  todoStore.addTodo(newTodoText.value)
  newTodoText.value = ''
}
</script>

<template>
  <form class="todo-form" @submit.prevent="handleSubmit">
    <input v-model="newTodoText" placeholder="Add a new to-do" type="text" />
    <button type="submit">Add</button>
  </form>
</template>

<style scoped>
.todo-form {
  display: flex;
  margin-bottom: 2rem;
}

.todo-form input {
  flex-grow: 1;
  padding: 0.75rem;
  border: 1px solid #ccc;
  border-radius: 4px 0 0 4px;
}

.todo-form button {
  padding: 0.75rem 1.5rem;
  border: none;
  background-color: #007bff;
  color: white;
  cursor: pointer;
  border-radius: 0 4px 4px 0;
}
</style>
