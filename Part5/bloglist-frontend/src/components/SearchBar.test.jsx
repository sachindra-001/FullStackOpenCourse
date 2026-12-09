import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import SearchBar from './SearchBar'

describe('SearchBar', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  test('debounces search input before calling onSearch', () => {
    const onSearch = vi.fn()

    render(<SearchBar onSearch={onSearch} />)

    fireEvent.change(screen.getByLabelText(/search blogs/i), {
      target: { value: 'react' },
    })

    act(() => {
      vi.advanceTimersByTime(399)
    })
    expect(onSearch).not.toHaveBeenCalledWith('react')

    act(() => {
      vi.advanceTimersByTime(1)
    })
    expect(onSearch).toHaveBeenCalledWith('react')
  })

  test('clears the query when Clear is clicked', () => {
    const onSearch = vi.fn()

    render(<SearchBar onSearch={onSearch} />)

    const input = screen.getByLabelText(/search blogs/i)
    fireEvent.change(input, { target: { value: 'node' } })

    fireEvent.click(screen.getByRole('button', { name: /clear/i }))

    expect(input).toHaveValue('')
  })
})
