import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import Dashboard from './Dashboard'
import userService from '../services/users'

vi.mock('../services/users', () => ({
  default: {
    getDashboard: vi.fn(),
  },
}))

const mockDashboard = {
  user: {
    id: 'u1',
    username: 'sachindra',
    name: 'Sachindra',
    title: 'MERN Developer',
    bio: 'Writing about React and Node',
    avatarUrl: '',
  },
  stats: {
    totalBlogs: 2,
    totalLikes: 18,
  },
  blogs: [
    { id: 'b1', title: 'First Blog', author: 'Sachindra', likes: 10 },
    { id: 'b2', title: 'Second Blog', author: 'Sachindra', likes: 8 },
  ],
}

describe('Dashboard', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  test('renders user info, stats, and published blogs', async () => {
    userService.getDashboard.mockResolvedValue(mockDashboard)

    render(
      <MemoryRouter>
        <Dashboard onDeleteBlog={vi.fn()} />
      </MemoryRouter>,
    )

    await waitFor(() => {
      expect(screen.getByText('Sachindra')).toBeInTheDocument()
    })

    expect(screen.getByText('@sachindra')).toBeInTheDocument()
    expect(screen.getByText('2')).toBeInTheDocument()
    expect(screen.getByText('18')).toBeInTheDocument()
    expect(screen.getByText('First Blog')).toBeInTheDocument()
    expect(screen.getByText('Second Blog')).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: /edit profile/i }),
    ).toBeInTheDocument()
  })

  test('updates stats and list when a blog is deleted from dashboard', async () => {
    const user = userEvent.setup()
    userService.getDashboard.mockResolvedValue(mockDashboard)
    const onDeleteBlog = vi.fn().mockResolvedValue(true)

    render(
      <MemoryRouter>
        <Dashboard onDeleteBlog={onDeleteBlog} />
      </MemoryRouter>,
    )

    await waitFor(() => {
      expect(screen.getByText('First Blog')).toBeInTheDocument()
    })

    const deleteButtons = screen.getAllByRole('button', { name: /delete/i })
    await user.click(deleteButtons[0])

    expect(onDeleteBlog).toHaveBeenCalledWith('b1', { redirect: false })

    await waitFor(() => {
      expect(screen.queryByText('First Blog')).toBeNull()
    })
    expect(screen.getByText('1')).toBeInTheDocument()
    expect(screen.getByText('8')).toBeInTheDocument()
  })
})
