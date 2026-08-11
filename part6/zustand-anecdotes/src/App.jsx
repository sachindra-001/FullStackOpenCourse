import useAnecdotes from './hooks/useAnecdotes'
import AnecdoteForm from './components/AnecdoteForm'
import AnecdoteList from './components/AnecdoteList'
import Notification from './components/Notification'
const App = () => {
  const { anecdotes, isPending, isError, addAnecdote } = useAnecdotes()

  if (isPending) {
    return <div>loading...</div>
  }

  if (isError) {
    return (
      <div>anecdote service is not available due to problems in server</div>
    )
  }

  return (
    <div>
      <Notification />
      <h3>Anecdote of the day</h3>

      <AnecdoteList anecdotes={anecdotes} />

      <AnecdoteForm onSubmit={addAnecdote} />
    </div>
  )
}

export default App
