import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { CompanyInfo } from './CompanyInfo'

const exampleData = {
  shortText: 'Extended com...',
  longText: 'Extended company information',
  lorem: 'Lorem ipsum dolor sit amet consectetur.',
}

describe('CompanyInfo Component', () => {
  test('initial rendering', () => {
    render(
      <CompanyInfo
        shortText={exampleData.shortText}
        longText={exampleData.longText}
        lorem={exampleData.lorem}
      />
    )

    expect(screen.getByText(exampleData.shortText)).toBeInTheDocument()
    expect(screen.getByText(exampleData.longText)).toBeInTheDocument()
    expect(screen.queryByText(exampleData.lorem)).not.toBeInTheDocument()
  })

  test('toggle information', async () => {
    render(
      <CompanyInfo
        shortText={exampleData.shortText}
        longText={exampleData.longText}
        lorem={exampleData.lorem}
      />
    )

    fireEvent.click(screen.getByRole('button'))

    await waitFor(() => {
      expect(screen.getByText(exampleData.lorem)).toBeInTheDocument()
    })
  })
})
