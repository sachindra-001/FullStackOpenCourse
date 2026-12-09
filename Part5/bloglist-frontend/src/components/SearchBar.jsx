import { useEffect, useState } from 'react'
import { Box, IconButton, InputAdornment, TextField } from '@mui/material'
import { CloseIcon, SearchIcon } from './icons'

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(query.trim())
    }, 400)

    return () => clearTimeout(timer)
  }, [query, onSearch])

  return (
    <Box sx={{ mb: 3 }}>
      <TextField
        fullWidth
        size="medium"
        label="Search blogs"
        placeholder="Search by title, author, or content"
        value={query}
        onChange={({ target }) => setQuery(target.value)}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start" sx={{ color: 'text.secondary' }}>
                <SearchIcon />
              </InputAdornment>
            ),
            endAdornment: query ? (
              <InputAdornment position="end">
                <IconButton
                  size="small"
                  edge="end"
                  aria-label="Clear search"
                  onClick={() => setQuery('')}
                >
                  <CloseIcon />
                </IconButton>
              </InputAdornment>
            ) : null,
          },
        }}
      />
    </Box>
  )
}

export default SearchBar
