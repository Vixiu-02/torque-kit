import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Converter from './Converter'

describe('Converter component', () => {
  it('renders a default conversion result', () => {
    render(<Converter onConvert={vi.fn()} />)
    expect(screen.getByTestId('conversion-result')).toHaveTextContent('ft-lb')
  })

  it('updates the result when the input value changes', async () => {
    const user = userEvent.setup()
    render(<Converter onConvert={vi.fn()} />)

    const input = screen.getByLabelText('wartość')
    await user.clear(input)
    await user.type(input, '50')

    expect(screen.getByTestId('conversion-result')).toHaveTextContent('36.88 ft-lb')
  })

  it('shows a validation message for invalid input', async () => {
    const user = userEvent.setup()
    render(<Converter onConvert={vi.fn()} />)

    const input = screen.getByLabelText('wartość')
    await user.clear(input)
    await user.type(input, 'abc')

    expect(screen.getByRole('alert')).toHaveTextContent('podaj poprawną liczbę')
    expect(screen.getByTestId('conversion-result')).toHaveTextContent('—')
  })

  it('calls onConvert with the current conversion when saving', async () => {
    const user = userEvent.setup()
    const onConvert = vi.fn()
    render(<Converter onConvert={onConvert} />)

    await user.click(screen.getByRole('button', { name: 'zapisz' }))

    expect(onConvert).toHaveBeenCalledWith(
      expect.objectContaining({ from: 'Nm', to: 'ft-lb', input: 100 }),
    )
  })

  it('resets the target unit list when the source unit changes', async () => {
    const user = userEvent.setup()
    render(<Converter onConvert={vi.fn()} />)

    await user.selectOptions(screen.getByLabelText('z'), 'bar')
    expect(screen.getByLabelText('na')).toHaveValue('psi')
  })
})
