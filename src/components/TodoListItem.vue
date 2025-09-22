<script lang="ts" setup>
import type { Todo } from '@/types'
import { useTodoStore } from '@/stores/todoStore.ts'

defineProps<{ todo: Todo }>()

const todoStore = useTodoStore()
</script>

<template>
  <li :class="{ completed: todo.completed }" class="todo-item">
    <span @click="todoStore.toggleTodo(todo.id)">
      {{ todo.text }}
    </span>
    <button @click="todoStore.removeTodo(todo.id)">X</button>
  </li>
</template>

<style scoped>
.todo-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem;
  border-bottom: 1px solid #eee;
}

.todo-item span {
  cursor: pointer;
}

.todo-item.completed span {
  text-decoration: line-through;
  color: #999;
}

.todo-item button {
  background: #dc3545;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  padding: 0.25rem 0.5rem;
}
</style>
