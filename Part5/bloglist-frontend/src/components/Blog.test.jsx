import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { expect, test, vi } from 'vitest'
import Blog from './Blog'
import userEvent from '@testing-library/user-event'

const renderBlog = (blog, props = {}) =>
  render(
    <MemoryRouter>
      <Blog blog={blog} {...props} />
    </MemoryRouter>,
  )

test('renders title and author, but not url or likes by default', () => {
  const blog = {
    title: 'React Testing',
    author: 'Sachindra',
    url: 'https://react.dev',
    likes: 15,
    user: {
      username: 'sachindra',
      name: 'Sachindra',
    },
  }

  renderBlog(blog, {
    user: blog.user,
    deleteBlog: () => {},
    updateLikes: () => {},
  })

  expect(screen.getByText(/React Testing/i)).toBeDefined()
  expect(screen.getByText(/Sachindra/i)).toBeDefined()

  expect(screen.queryByText('https://react.dev')).toBeNull()

  expect(screen.queryByText(/likes 15/i)).toBeNull()
})

test('shows the url and likes when the view button is clicked', async () => {
  const user = userEvent.setup()

  const blog = {
    title: 'React Testing',
    author: 'Sachindra',
    url: 'https://react.dev',
    likes: 15,
  }

  renderBlog(blog, {
    user: blog.user,
    deleteBlog: () => {},
    updateLikes: () => {},
  })

  const viewButton = screen.getByRole('button', { name: /view/i })
  await user.click(viewButton)

  expect(screen.getByText('https://react.dev')).toBeInTheDocument()

  expect(screen.getByText(/likes 15/i)).toBeInTheDocument()
})

test('clicking the like button twice calls the event handler twice', async () => {
  const user = userEvent.setup()

  const updateLikes = vi.fn()

  const blog = {
    title: 'React Testing',
    author: 'Sachindra',
    url: 'https://react.dev',
    likes: 15,
    user: {
      username: 'sachindra',
      name: 'Sachindra',
    },
  }

  renderBlog(blog, {
    user: blog.user,
    deleteBlog: () => {},
    updateLikes,
  })

  const viewButton = screen.getByRole('button', { name: /view/i })
  await user.click(viewButton)

  const likeButton = screen.getByRole('button', { name: /like/i })

  await user.click(likeButton)
  await user.click(likeButton)

  expect(updateLikes).toHaveBeenCalledTimes(2)
})

test('links the author to their profile', () => {
  const blog = {
    id: 'b1',
    title: 'React Testing',
    author: 'Sachindra',
    url: 'https://react.dev',
    likes: 15,
    user: {
      id: 'u1',
      username: 'sachindra',
      name: 'Sachindra',
    },
  }

  renderBlog(blog, { user: null })

  const authorLink = screen.getByRole('link', { name: 'Sachindra' })
  expect(authorLink).toHaveAttribute('href', '/users/u1')
})
