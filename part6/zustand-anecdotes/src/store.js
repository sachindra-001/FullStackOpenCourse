import { create } from 'zustand'

const store = create((set) => ({
  anecdotes: [
    {
      content: 'If it hurts, do it more often',
      id: 1,
      votes: 0,
    },
    {
      content: 'Adding manpower to a late software project makes it later!',
      id: 2,
      votes: 0,
    },
    {
      content:
        'The first 90 percent of the code accounts for the first 90 percent of the development time...',
      id: 3,
      votes: 0,
    },
    {
      content:
        'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
      id: 4,
      votes: 0,
    },
    {
      content: 'Premature optimization is the root of all evil.',
      id: 5,
      votes: 0,
    },
  ],

  vote: (id) =>
    set((state) => ({
      anecdotes: state.anecdotes.map((anecdote) =>
        anecdote.id === id
          ? { ...anecdote, votes: anecdote.votes + 1 }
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
}))
{
  ;('anecdote-storage')
}

export default store
