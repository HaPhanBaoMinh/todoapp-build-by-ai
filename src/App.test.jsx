import { render, screen, fireEvent } from '@testing-library/react'
import App from './App'
import { describe, it, expect, beforeEach } from 'vitest'

describe('Todo App', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('renders correctly', () => {
    render(<App />)
    expect(screen.getByText('Todo App')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Add a new task...')).toBeInTheDocument()
  })

  it('adds a new todo (TC-001)', () => {
    render(<App />)
    const input = screen.getByPlaceholderText('Add a new task...')
    const button = screen.getByText('Add')
    
    fireEvent.change(input, { target: { value: 'Buy groceries' } })
    fireEvent.click(button)
    
    expect(screen.getByText('Buy groceries')).toBeInTheDocument()
    expect(input.value).toBe('')
  })

  it('does not add empty input (TC-002)', () => {
    render(<App />)
    const button = screen.getByText('Add')
    
    fireEvent.click(button)
    
    expect(screen.queryByRole('listitem')).not.toBeInTheDocument()
  })

  it('toggles a todo status (TC-004)', () => {
    render(<App />)
    const input = screen.getByPlaceholderText('Add a new task...')
    const button = screen.getByText('Add')
    
    fireEvent.change(input, { target: { value: 'Buy groceries' } })
    fireEvent.click(button)
    
    const checkbox = screen.getByRole('checkbox')
    expect(checkbox).not.toBeChecked()
    
    fireEvent.click(checkbox)
    expect(checkbox).toBeChecked()
  })

  it('deletes a todo (TC-003)', () => {
    render(<App />)
    const input = screen.getByPlaceholderText('Add a new task...')
    const button = screen.getByText('Add')
    
    fireEvent.change(input, { target: { value: 'Buy groceries' } })
    fireEvent.click(button)
    
    expect(screen.getByText('Buy groceries')).toBeInTheDocument()
    
    const deleteButton = screen.getByText('✕')
    fireEvent.click(deleteButton)
    
    expect(screen.queryByText('Buy groceries')).not.toBeInTheDocument()
  })
})