import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { Todo } from '@/types'

export const useTodoStore = defineStore('todos', () => {
  // --- STATE ---
  const todos = ref<Todo[]>([])
  const nextId = ref(0)

  // --- ACTIONS ---

  function addTodo(text: string) {
    if (!text) return
    todos.value.push({
      id: nextId.value++,
      text: text,
      completed: false,
    })
  }

  function removeTodo(id: number) {
    todos.value = todos.value.filter((todo) => todo.id !== id)
  }

  function toggleTodo(id: number) {
    const todo = todos.value.find((todo) => todo.id === id)
    if (todo) {
      todo.completed = !todo.completed
    }
  }

  // --- GETTERS ---

  const completedTodos = computed(() => {
    return todos.value.filter((todo) => todo.completed)
  })

  const incompleteTodos = computed(() => {
    return todos.value.filter((todo) => !todo.completed)
  })

  // --- RETURN PUBLLIC API ---
  return {
    todos,
    addTodo,
    removeTodo,
    toggleTodo,
    completedTodos,
    incompleteTodos,
  }
})
