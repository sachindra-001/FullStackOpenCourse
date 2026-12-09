import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import CommentSection from './CommentSection'
import commentService from '../services/comments'

vi.mock('../services/comments', () => ({
  default: {
    getByBlogId: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    remove: vi.fn(),
  },
}))

const sampleComments = [
  {
    id: 'c1',
    content: 'Great post!',
    createdAt: '2026-11-28T10:00:00.000Z',
    updatedAt: '2026-11-28T10:00:00.000Z',
    user: { id: 'u1', username: 'sachindra', name: 'Sachindra' },
  },
  {
    id: 'c2',
    content: 'Thanks for sharing.',
    createdAt: '2026-11-28T11:00:00.000Z',
    updatedAt: '2026-11-28T11:00:00.000Z',
    user: { id: 'u2', username: 'alex', name: 'Alex' },
  },
]

describe('CommentSection', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.spyOn(window, 'confirm').mockReturnValue(true)
  })

  test('displays comments and shows Edit/Delete only for comment owner', async () => {
    commentService.getByBlogId.mockResolvedValue(sampleComments)

    render(
      <MemoryRouter>
        <CommentSection
          blogId="b1"
          currentUser={{ id: 'u1', username: 'sachindra', name: 'Sachindra' }}
        />
      </MemoryRouter>,
    )

    await waitFor(() => {
      expect(screen.getByText('Great post!')).toBeInTheDocument()
    })

    expect(screen.getByText('Thanks for sharing.')).toBeInTheDocument()
    expect(screen.getByText('Sachindra')).toBeInTheDocument()
    expect(screen.getByText('Alex')).toBeInTheDocument()

    // Only 1 Edit and 1 Delete button (for u1's comment, not u2's)
    expect(screen.getAllByRole('button', { name: /^edit$/i })).toHaveLength(1)
    expect(screen.getAllByRole('button', { name: /^delete$/i })).toHaveLength(1)
  })

  test('allows authenticated user to add, edit, and delete a comment', async () => {
    const user = userEvent.setup({ delay: null })
    commentService.getByBlogId.mockResolvedValue([sampleComments[0]])
    commentService.create.mockResolvedValue({
      id: 'c3',
      content: 'New comment',
      createdAt: '2026-11-28T12:00:00.000Z',
      updatedAt: '2026-11-28T12:00:00.000Z',
      user: { id: 'u1', username: 'sachindra', name: 'Sachindra' },
    })
    commentService.update.mockResolvedValue({
      ...sampleComments[0],
      content: 'Updated post!',
      updatedAt: '2026-11-28T12:05:00.000Z',
    })
    commentService.remove.mockResolvedValue()

    render(
      <MemoryRouter>
        <CommentSection
          blogId="b1"
          currentUser={{ id: 'u1', username: 'sachindra', name: 'Sachindra' }}
        />
      </MemoryRouter>,
    )

    await waitFor(() => {
      expect(screen.getByText('Great post!')).toBeInTheDocument()
    })

    // Add comment
    const input = screen.getByLabelText(/add a comment/i)
    await user.type(input, 'New comment')
    await user.click(screen.getByRole('button', { name: /post comment/i }))

    await waitFor(() => {
      expect(screen.getByText('New comment')).toBeInTheDocument()
    })

    // Edit first comment
    const editButtons = screen.getAllByRole('button', { name: /^edit$/i })
    await user.click(editButtons[1])
    const editBox = screen.getByDisplayValue('Great post!')
    await user.clear(editBox)
    await user.type(editBox, 'Updated post!')
    await user.click(screen.getByRole('button', { name: /^save$/i }))

    await waitFor(() => {
      expect(screen.getByText('Updated post!')).toBeInTheDocument()
    })

    // Delete comment
    const deleteButtons = screen.getAllByRole('button', { name: /^delete$/i })
    await user.click(deleteButtons[0])

    await waitFor(() => {
      expect(screen.queryByText('New comment')).toBeNull()
    })
  })

  test('prompts unauthenticated user to log in instead of showing comment form', async () => {
    commentService.getByBlogId.mockResolvedValue([])

    render(
      <MemoryRouter>
        <CommentSection blogId="b1" currentUser={null} />
      </MemoryRouter>,
    )

    await waitFor(() => {
      expect(screen.getByText(/to leave a comment/i)).toBeInTheDocument()
    })
    expect(screen.queryByRole('button', { name: /post comment/i })).toBeNull()
  })
})
