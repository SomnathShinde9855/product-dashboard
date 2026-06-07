import React from 'react'
import { render, screen } from '@testing-library/react'
import ProductList from '../ProductList'

describe('ProductList', () => {
  test('shows message when no products are in stock', () => {
    const products = [
      { id: 1, name: 'A', price: 1, inStock: false },
      { id: 2, name: 'B', price: 2, inStock: false },
    ]

    render(<ProductList products={products} />)

    expect(screen.getByText(/no products are currently in stock/i)).toBeInTheDocument()
  })

  test('renders ProductCard entries when at least one product is in stock', () => {
    const products = [
      { id: 1, name: 'Alpha', price: 5, inStock: true },
      { id: 2, name: 'Beta', price: 10, inStock: false },
    ]

    render(<ProductList products={products} />)

    expect(screen.getByRole('heading', { name: /alpha/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /beta/i })).toBeInTheDocument()
  })
})
