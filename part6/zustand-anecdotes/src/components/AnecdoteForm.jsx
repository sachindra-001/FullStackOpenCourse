import { useContext } from 'react'
import NotificationContext from '../NotificationContext'

const AnecdoteForm = ({ onSubmit }) => {
  const { setNotification } = useContext(NotificationContext)

  const createAnecdote = async (event) => {
    event.preventDefault()

    const content = event.target.anecdote.value

    if (content.trim().length < 5) {
      return
    }

    await onSubmit(content)

    setNotification(`New anecdote: "${content}" added`)

    event.target.reset()
  }

  return (
    <div>
      <h2>create new</h2>

      <form onSubmit={createAnecdote}>
        <input name="anecdote" />

        <button type="submit">create</button>
      </form>
    </div>
  )
}

export default AnecdoteForm
