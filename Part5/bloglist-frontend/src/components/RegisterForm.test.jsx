import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, test, vi } from 'vitest'
import RegisterForm from './RegisterForm'

const fillForm = async (user, { password, confirmPassword }) => {
  await user.type(screen.getByLabelText(/^name/i), 'Sachindra')
  await user.type(screen.getByLabelText(/^username/i), 'sachindra')
  await user.type(screen.getByLabelText(/^password/i), password)
  await user.type(screen.getByLabelText(/confirm password/i), confirmPassword)
}

describe('RegisterForm', () => {
  test('submits the registration details', async () => {
    const user = userEvent.setup({ delay: null })
    const onRegister = vi.fn().mockResolvedValue()

    render(
      <MemoryRouter>
        <RegisterForm onRegister={onRegister} />
      </MemoryRouter>,
    )

    await fillForm(user, {
      password: 'secret123',
      confirmPassword: 'secret123',
    })
    await user.click(screen.getByRole('button', { name: /create account/i }))

    await waitFor(() => {
      expect(onRegister).toHaveBeenCalledWith({
        username: 'sachindra',
        name: 'Sachindra',
        password: 'secret123',
      })
    })
  })

  test('shows an error and does not submit when passwords differ', async () => {
    const user = userEvent.setup({ delay: null })
    const onRegister = vi.fn()

    render(
      <MemoryRouter>
        <RegisterForm onRegister={onRegister} />
      </MemoryRouter>,
    )

    await fillForm(user, {
      password: 'secret123',
      confirmPassword: 'different',
    })
    await user.click(screen.getByRole('button', { name: /create account/i }))

    expect(screen.getByText(/passwords do not match/i)).toBeInTheDocument()
    expect(onRegister).not.toHaveBeenCalled()
  })

  test('shows the backend error when registration fails', async () => {
    const user = userEvent.setup({ delay: null })
    const onRegister = vi.fn().mockRejectedValue({
      response: { data: { error: 'expected `username` to be unique' } },
    })

    render(
      <MemoryRouter>
        <RegisterForm onRegister={onRegister} />
      </MemoryRouter>,
    )

    await fillForm(user, {
      password: 'secret123',
      confirmPassword: 'secret123',
    })
    await user.click(screen.getByRole('button', { name: /create account/i }))

    await waitFor(() => {
      expect(
        screen.getByText(/expected `username` to be unique/i),
      ).toBeInTheDocument()
    })
  })
})
