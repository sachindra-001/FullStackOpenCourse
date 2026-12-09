import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, test, vi, beforeEach } from 'vitest'
import UserProfile from './UserProfile'
import userService from '../services/users'

vi.mock('../services/users', () => ({
  default: {
    getById: vi.fn(),
    followUser: vi.fn(),
    unfollowUser: vi.fn(),
  },
}))

const mockProfile = {
  id: 'u1',
  username: 'sachindra',
  name: 'Sachindra',
  title: 'Full Stack Developer',
  bio: 'Building MERN apps',
  location: 'India',
  website: 'https://example.com',
  avatarUrl: '',
  followers: [],
  following: [],
  blogs: [
    {
      id: 'b1',
      title: 'React Testing',
      author: 'Sachindra',
      likes: 15,
    },
  ],
}

const renderProfile = (currentUser, profileId = 'u1') => {
  return render(
    <MemoryRouter initialEntries={[`/users/${profileId}`]}>
      <Routes>
        <Route
          path="/users/:id"
          element={<UserProfile currentUser={currentUser} />}
        />
      </Routes>
    </MemoryRouter>,
  )
}

describe('UserProfile', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  test('renders user profile details, blogs, and Edit Profile button for owner', async () => {
    userService.getById.mockResolvedValue(mockProfile)

    renderProfile({ id: 'u1', username: 'sachindra', name: 'Sachindra' })

    await waitFor(() => {
      expect(screen.getByText('Sachindra')).toBeInTheDocument()
    })

    expect(screen.getByText('@sachindra')).toBeInTheDocument()
    expect(screen.getByText('Full Stack Developer')).toBeInTheDocument()
    expect(screen.getByText('Building MERN apps')).toBeInTheDocument()
    expect(screen.getByText('React Testing')).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: /edit profile/i }),
    ).toBeInTheDocument()
  })

  test('hides Edit Profile button when viewing another user profile', async () => {
    userService.getById.mockResolvedValue(mockProfile)

    renderProfile({ id: 'u2', username: 'otheruser', name: 'Other' })

    await waitFor(() => {
      expect(screen.getByText('Sachindra')).toBeInTheDocument()
    })

    expect(screen.queryByRole('link', { name: /edit profile/i })).toBeNull()
  })

  test('displays error alert when profile fetch fails', async () => {
    userService.getById.mockRejectedValue(new Error('Not found'))

    renderProfile({ id: 'u1', username: 'sachindra' }, 'unknown-id')

    await waitFor(() => {
      expect(
        screen.getByText(/could not load user profile/i),
      ).toBeInTheDocument()
    })
  })

  test('follows and unfollows another user', async () => {
    const user = userEvent.setup()
    userService.getById.mockResolvedValue(mockProfile)
    userService.followUser.mockResolvedValue({
      following: true,
      profile: {
        ...mockProfile,
        followers: [{ id: 'u2', username: 'otheruser', name: 'Other' }],
      },
    })
    userService.unfollowUser.mockResolvedValue({
      following: false,
      profile: mockProfile,
    })

    renderProfile({ id: 'u2', username: 'otheruser', name: 'Other' })

    await waitFor(() => {
      expect(screen.getByText('Sachindra')).toBeInTheDocument()
    })

    await user.click(screen.getByRole('button', { name: /^follow$/i }))

    await waitFor(() => {
      expect(userService.followUser).toHaveBeenCalledWith('u1')
    })

    const unfollowButton = await screen.findByRole('button', {
      name: /unfollow/i,
    })
    expect(unfollowButton).toBeInTheDocument()
    expect(screen.getByText('1 Followers')).toBeInTheDocument()

    await user.click(unfollowButton)

    await waitFor(() => {
      expect(userService.unfollowUser).toHaveBeenCalledWith('u1')
    })
    expect(
      await screen.findByRole('button', { name: /^follow$/i }),
    ).toBeInTheDocument()
  })
})
