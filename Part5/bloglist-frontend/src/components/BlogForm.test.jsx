import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import BlogForm from './BlogForm'

test('calls the event handler with the right details when a new blog is created', async () => {
  const user = userEvent.setup({ delay: null })
  const createBlog = vi.fn()

  render(<BlogForm createBlog={createBlog} />)

  const inputs = screen.getAllByRole('textbox')

  await user.type(inputs[0], 'React Testing')
  await user.type(inputs[1], 'Sachindra')
  await user.type(inputs[2], 'https://react.dev')
  await user.type(inputs[3], 'A practical guide to testing React apps.')

  const createButton = screen.getByRole('button', { name: /create/i })
  await user.click(createButton)

  expect(createBlog).toHaveBeenCalledTimes(1)

  expect(createBlog.mock.calls[0][0]).toEqual({
    title: 'React Testing',
    author: 'Sachindra',
    url: 'https://react.dev',
    content: 'A practical guide to testing React apps.',
    likes: 0,
  })
})
