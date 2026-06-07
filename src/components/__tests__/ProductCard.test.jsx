import React from 'react'
import { render, screen } from '@testing-library/react'
import ProductCard from '../ProductCard'

describe('ProductCard', () => {
  test('renders product information when in stock', () => {
    const product = { name: 'Widget', price: 9.5, inStock: true }

    render(<ProductCard product={product} />)

    expect(screen.getByRole('heading', { name: /widget/i })).toBeInTheDocument()
    expect(screen.getByText('$9.50')).toBeInTheDocument()
    expect(screen.getByText(/in stock/i)).toBeInTheDocument()

    const button = screen.getByRole('button', { name: /add to cart/i })
    expect(button).toBeEnabled()
  })

  test('renders out-of-stock state correctly', () => {
    const product = { name: 'Gadget', price: 12, inStock: false }

    render(<ProductCard product={product} />)

    expect(screen.getByRole('heading', { name: /gadget/i })).toBeInTheDocument()
    expect(screen.getByText('$12.00')).toBeInTheDocument()
    expect(screen.getByText(/out of stock/i)).toBeInTheDocument()

    const button = screen.getByRole('button', { name: /notify me/i })
    expect(button).toBeDisabled()
  })
})
