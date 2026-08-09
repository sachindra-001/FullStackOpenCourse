import useAnecdoteStore from '../store'

const AnecdoteForm = () => {
  const addAnecdote = useAnecdoteStore((state) => state.addAnecdote)

  const createAnecdote = (event) => {
    event.preventDefault()

    const content = event.target.anecdote.value

    if (content.trim() === '') {
      return
    }

    addAnecdote(content)

    event.target.anecdote.value = ''
  }

  return (
    <div>
      <h2>create new</h2>

      <form onSubmit={createAnecdote}>
        <input name="anecdote" />

        <br />

        <button type="submit">create</button>
      </form>
    </div>
  )
}

export default AnecdoteForm
