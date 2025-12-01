import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', {
  state: () => {
    return { count: 0, selected: 1 }
  },
  actions: {
    increment() {
      this.count++
    },
    setSelected(index) {
      this.selected = index
    }
  }
})
