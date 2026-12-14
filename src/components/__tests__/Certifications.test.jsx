import { fireEvent, render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Certifications from '../Certifications.jsx'
import { site } from '../../config/site.js'

describe('Certifications', () => {
  it('renders the first page of certification titles as a compact grid', () => {
    render(<Certifications />)
    expect(screen.getByText('Introduction to Data Science')).toBeInTheDocument()
    expect(screen.getByText('Data Science Essentials with Python')).toBeInTheDocument()
    expect(screen.getByText('Data Analytics Essentials')).toBeInTheDocument()
    expect(screen.getByText('Introduction to Modern AI')).toBeInTheDocument()
  })

  it('paginates when there is more than one page', () => {
    render(<Certifications />)
    expect(screen.getByRole('button', { name: /next/i })).toBeInTheDocument()
  })

  it('shows twelve credentials per page', () => {
    render(<Certifications />)
    expect(screen.getAllByRole('button', { name: /credential details/i })).toHaveLength(12)
    expect(screen.getByText('JavaScript Essentials 1')).toBeInTheDocument()
    expect(screen.getByText('HTML Essentials')).toBeInTheDocument()
    expect(screen.getByText('Meralco IDOL Hackathon 2026: First Runner-Up')).toBeInTheDocument()
    expect(screen.queryByText('4-hour Webinar on Data Privacy Awareness')).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: /next/i }))
    expect(screen.getByText('4-hour Webinar on Data Privacy Awareness')).toBeInTheDocument()
  })

  it('shows a certificate preview thumbnail even for credentials without a badge', () => {
    render(<Certifications />)
    const noBadge = site.certifications.find((c) => !c.badge)
    expect(noBadge).toBeTruthy()

    let page = 0
    while (!screen.queryByRole('button', { name: new RegExp(`view ${noBadge.title} credential details`, 'i') })) {
      fireEvent.click(screen.getByRole('button', { name: /next/i }))
      page += 1
      if (page > 5) throw new Error('credential without a badge was not found on any page')
    }

    const card = screen.getByRole('button', { name: new RegExp(`view ${noBadge.title} credential details`, 'i') })
    const thumbnail = card.querySelector('img')
    expect(thumbnail).toHaveAttribute('src', noBadge.certificatePreview)
  })

  it('opens a detail dialog with badge, certificate evidence, and credential id on click', () => {
    render(<Certifications />)
    fireEvent.click(screen.getByRole('button', { name: /view introduction to data science credential details/i }))
    expect(screen.getByRole('dialog', { name: /introduction to data science details/i })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Introduction to Data Science certificate preview' })).toBeInTheDocument()

    const withId = site.certifications.find((c) => c.credentialId)
    fireEvent.click(screen.getByRole('button', { name: 'Close credential details' }))
    fireEvent.click(screen.getByRole('button', { name: new RegExp(`view ${withId.title} credential details`, 'i') }))
    expect(screen.getByText(new RegExp(withId.credentialId))).toBeInTheDocument()
  })
})
