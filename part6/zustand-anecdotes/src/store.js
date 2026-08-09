import { create } from 'zustand'

const useAnecdoteStore = create((set) => ({
  anecdotes: [],

  filter: '',

  vote: (id) =>
    set((state) => ({
      anecdotes: state.anecdotes.map((anecdote) =>
        anecdote.id === id
          ? {
              ...anecdote,
              votes: anecdote.votes + 1,
            }
          : anecdote,
      ),
    })),

  addAnecdote: (content) =>
    set((state) => ({
      anecdotes: [
        ...state.anecdotes,
        {
          content,
          id: Date.now(),
          votes: 0,
        },
      ],
    })),

  setFilter: (filter) =>
    set({
      filter,
    }),

  initialize: (anecdotes) =>
    set({
      anecdotes,
    }),
}))

export default useAnecdoteStore
