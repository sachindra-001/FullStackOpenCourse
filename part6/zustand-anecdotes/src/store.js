import { create } from 'zustand'
import anecdoteService from './services/anecdotes'

const useAnecdoteStore = create((set, get) => ({
  anecdotes: [],

  filter: '',

  actions: {
    initialize: async () => {
      const anecdotes = await anecdoteService.getAll()

      set({
        anecdotes,
      })
    },

    add: async (content) => {
      const newAnecdote = await anecdoteService.createNew(content)

      set((state) => ({
        anecdotes: state.anecdotes.concat(newAnecdote),
      }))
    },

    vote: async (id) => {
      const anecdote = get().anecdotes.find((anecdote) => anecdote.id === id)

      const updatedAnecdote = await anecdoteService.update(id, {
        ...anecdote,
        votes: anecdote.votes + 1,
      })

      set((state) => ({
        anecdotes: state.anecdotes.map((anecdote) =>
          anecdote.id === id ? updatedAnecdote : anecdote,
        ),
      }))
    },

    remove: async (id) => {
      await anecdoteService.remove(id)

      set((state) => ({
        anecdotes: state.anecdotes.filter((anecdote) => anecdote.id !== id),
      }))
    },

    setFilter: (filter) => {
      set({
        filter,
      })
    },
  },
}))

export default useAnecdoteStore
