<script lang="ts" setup>
import { useTodoStore } from '@/stores/todoStore.ts'
import TodoListItem from '@/components/TodoListItem.vue'

const todoStore = useTodoStore()
</script>

<template>
  <div class="todo-list">
    <h3>To-Do ({{ todoStore.incompleteTodos.length }})</h3>
  </div>
  <ul>
    <TodoListItem v-for="todo in todoStore.incompleteTodos" :key="todo.id" :todo="todo" />
  </ul>

  <h3 class="completed-title">Completed ({{ todoStore.completedTodos.length }})</h3>
  <ul>
    <TodoListItem v-for="todo in todoStore.completedTodos" :key="todo.id" :todo="todo" />
  </ul>
</template>

<style scoped>
.todo-list ul {
  list-style: none;
  padding: 0;
}

.completed-title {
  margin-top: 2rem;
}
</style>
