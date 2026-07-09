import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import TorqueSequence from './TorqueSequence'

describe('TorqueSequence component', () => {
  it('renders a diagram and an ordered bolt list for the default bolt count', () => {
    render(<TorqueSequence />)
    expect(screen.getByRole('img', { name: /diagram sekwencji/i })).toBeInTheDocument()
    expect(screen.getByTestId('sequence-order').children).toHaveLength(8)
  })

  it('updates the sequence when the bolt count changes', async () => {
    const user = userEvent.setup()
    render(<TorqueSequence />)

    await user.selectOptions(screen.getByLabelText('liczba śrub'), '5')
    expect(screen.getByTestId('sequence-order').children).toHaveLength(5)
  })

  it('shows torque stages for a valid target torque', () => {
    render(<TorqueSequence />)
    expect(screen.getByText(/przejście 1: 60 Nm/)).toBeInTheDocument()
    expect(screen.getByText(/przejście 2: 120 Nm/)).toBeInTheDocument()
  })

  it('hides torque stages for an invalid target torque', async () => {
    const user = userEvent.setup()
    render(<TorqueSequence />)

    const input = screen.getByLabelText('docelowy moment (Nm)')
    await user.clear(input)

    expect(screen.queryByText(/przejście 1/)).not.toBeInTheDocument()
  })
})
