import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { site } from '../site.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..')
const publicFile = (url) => path.join(root, 'public', url.replace(/^\//, ''))

describe('site config', () => {
  it('uses no em dashes in headline copy (banned punctuation)', () => {
    const text = `${site.role} ${site.roleSub} ${site.tagline} ${site.hero} ${site.bio} ${site.education.degree}`
    expect(text).not.toMatch(/—|--/)
  })

  it('leads with the four priority roles in order', () => {
    expect(site.roles).toEqual([
      'Data Analyst',
      'Web Developer',
      'Project Management',
      'AI / Machine Learning',
    ])
  })

  it('exposes ten project-grounded skill categories in order', () => {
    expect(site.skills).toHaveLength(10)
    expect(site.skills.map((s) => s.title)).toEqual([
      'Languages',
      'Frontend & Mobile',
      'Backend & Data',
      'AI / Machine Learning',
      'Data & Statistics',
      'Software Engineering & Quality',
      'Research & Writing',
      'Office & Administration',
      'Leadership & Communication',
      'Tools',
    ])
  })

  it('defines the four focus pillars, each with a blurb', () => {
    expect(site.focus.map((f) => f.label)).toEqual([
      'Data Analysis',
      'Web Development',
      'Project Management',
      'AI / Machine Learning',
    ])
    for (const f of site.focus) {
      expect(typeof f.blurb).toBe('string')
      expect(f.blurb.length).toBeGreaterThan(0)
    }
  })

  it('keeps a degree line with no year field', () => {
    expect(site.education.degree).toMatch(/BS Computer Science/)
    expect(site.education.year).toBeUndefined()
  })

  it('defines the approved college and church leadership history', () => {
    expect(site.leadership).toEqual([
      {
        org: 'Laguna State Polytechnic University - Santa Cruz Campus',
        category: 'Campus Leadership',
        icon: 'fa-building-columns',
        distinction: 'LSPU Senior High School - Graduated with High Honors',
        roles: [
          {
            title: 'Event Coordinator',
            unit: 'Student Organization of the College of Computer Studies (SOCCS)',
            period: '2026 - 2027',
          },
          {
            title: 'Vice Chairperson',
            unit: 'College Commission on Elections (COMELEC), College of Computer Studies',
            period: '2025 - 2026',
          },
          {
            title: 'Player and Secretary',
            unit: 'LSPU Iron Fist Karatedo',
            period: '2025 - 2026',
            achievement: 'STRASUC qualifier and silver medalist',
          },
          {
            title: 'Auditor',
            unit: 'Computer Science Society (CSS)',
            period: '2024 - 2025',
          },
        ],
      },
      {
        org: 'Santa Cruz Bible Christian Church',
        category: 'Community Service',
        icon: 'fa-church',
        roles: [
          {
            title: 'Secretary',
            unit: 'SBCC LAM (Laguna, Alabang, Muntinlupa)',
            period: '2026 - Present',
          },
          { title: 'Youth President', period: '2024 - Present' },
          { title: 'Ministry Treasurer', period: '2024 - Present' },
        ],
      },
    ])
    expect(JSON.stringify(site.leadership)).not.toMatch(/Pedro Guevara|English and Forensic|Grade 8|Grade 9/)
  })

  it('has a one-line tagline', () => {
    expect(typeof site.tagline).toBe('string')
    expect(site.tagline.length).toBeGreaterThan(0)
  })

  it('lists certification programs each with a title, description, and skills', () => {
    expect(Array.isArray(site.certifications)).toBe(true)
    expect(site.certifications.length).toBeGreaterThanOrEqual(6)
    for (const c of site.certifications) {
      expect(typeof c.title).toBe('string')
      expect(c.title.length).toBeGreaterThan(0)
      expect(typeof c.description).toBe('string')
      expect(c.description.length).toBeGreaterThan(0)
      expect(Array.isArray(c.skills)).toBe(true)
      expect(c.skills.length).toBeGreaterThan(0)
    }
  })

  it('uses URL-safe local certificate and preview paths that exist', () => {
    expect(site.certifications).toHaveLength(19)
    for (const credential of site.certifications) {
      for (const field of ['certificate', 'certificatePreview']) {
        expect(credential[field]).toMatch(/^\/credentials\/[a-z0-9/-]+\.(pdf|png|jpg|webp)$/)
        expect(fs.existsSync(publicFile(credential[field]))).toBe(true)
      }
      if (credential.badge) {
        expect(fs.existsSync(publicFile(credential.badge))).toBe(true)
      }
    }
  })

  it('uses evidence-grounded metadata for newly supplied credentials', () => {
    expect(site.certifications).toEqual(expect.arrayContaining([
      expect.objectContaining({
        title: 'Hack4AProgress 2026: Top 3 Finalist',
        issuer: 'DOST CALABARZON',
        certificate: '/credentials/certificates/dost-calabarzon-certificate-of-recognition.pdf',
        certificatePreview: '/credentials/previews/dost-calabarzon-recognition.webp',
      }),
      expect.objectContaining({
        title: 'Meralco IDOL Hackathon 2026: First Runner-Up',
        issuer: 'Meralco and Meralco Power Academy',
        issued: 'Nov 13, 2026',
        certificate: '/credentials/certificates/idol-hackathon-winners-certificate.pdf',
        certificatePreview: '/credentials/previews/idol-hackathon-winner.webp',
      }),
      expect.objectContaining({
        title: '1st UMAK International Research Congress 2026: Certificate of Participation',
        issuer: 'University of Makati',
        issued: 'Oct 29, 2026',
        certificate: '/credentials/certificates/1st-umak-international-research-congress-2026.pdf',
        certificatePreview: '/credentials/previews/1st-umak-international-research-congress-2026.webp',
      }),
      expect.objectContaining({
        title: 'Are your s3crets safe? Fortifying Your Arsenal Against AWS Bucket Breaches',
        issuer: 'GC Bitbarkada',
        issued: 'Oct 1, 2025',
      }),
      expect.objectContaining({
        title: 'Integrated OS – Be More Digi-TALINO',
        issuer: 'Integrated Office Solutions, Inc.',
        issued: 'Sep 5, 2025',
      }),
      expect.objectContaining({
        title: 'JavaScript Essentials 1',
        issuer: 'Cisco Networking Academy',
        issued: 'Oct 5, 2026',
        badge: '/credentials/badges/javascript-essentials-1.png',
        certificate: '/credentials/certificates/javascript-essentials-1.pdf',
        certificatePreview: '/credentials/previews/javascript-essentials-1.webp',
      }),
      expect.objectContaining({
        title: 'HTML Essentials',
        issuer: 'Cisco Networking Academy',
        issued: 'Oct 7, 2026',
        credentialId: '',
        url: '',
        badge: '/credentials/badges/html-essentials.png',
        certificate: '/credentials/certificates/html-essentials.pdf',
        certificatePreview: '/credentials/previews/html-essentials.webp',
        description:
          'Cisco, in collaboration with JS Institute, coursework covering HTML5 document structure, text formatting, hyperlinks, multimedia, forms, accessibility, and web development best practices, preparing learners for the WDE™ Certified Entry-Level Web Developer exam.',
        skills: [
          'Best Practices in Web Development',
          'Entry-Level Web Development',
          'Forms and Data Collection',
          'HTML Fundamentals',
          'Hyperlinks and Multimedia Integration',
          'Structuring Web Content',
          'Web Accessibility and Usability',
          'Web Development Basics',
        ],
      }),
      expect.objectContaining({
        title: 'Claude Code 101',
        issuer: 'Anthropic',
        issued: 'Sep 18, 2026',
      }),
      expect.objectContaining({
        title: 'AI-Driven Software Development: From Wireframe to App – with a Focus on Security and Assurance',
        issuer: 'Computer Science Society Organization',
        issued: 'Dec 3, 2025',
      }),
    ]))

    const javascriptIndex = site.certifications.findIndex((credential) => credential.title === 'JavaScript Essentials 1')
    expect(site.certifications.slice(javascriptIndex, javascriptIndex + 4).map((credential) => credential.title)).toEqual([
      'JavaScript Essentials 1',
      'HTML Essentials',
      'Apply AI: Update Your Resume',
      'Claude Code 101',
    ])
  })

  it('defines semantic light and dark theme tokens', () => {
    const css = fs.readFileSync(path.join(root, 'src/index.css'), 'utf8')
    for (const token of ['--color-ink', '--color-panel', '--color-foreground', '--color-muted', '--color-primary']) {
      expect(css).toContain(token)
    }
    expect(css).toMatch(/\.dark\s*\{/)
  })

  it('keeps all configured local portfolio assets present', () => {
    const urls = site.certifications.flatMap((credential) => [
      credential.badge,
      credential.certificate,
      credential.certificatePreview,
    ]).filter(Boolean)

    for (const url of urls) {
      expect(fs.existsSync(publicFile(url)), `missing public asset: ${url}`).toBe(true)
    }
  })

  it('bootstraps the persisted theme before the page body can paint', () => {
    const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8')
    expect(html.indexOf("localStorage.getItem('portfolio-theme')")).toBeGreaterThan(-1)
    expect(html.indexOf("document.documentElement.classList.toggle('dark'")).toBeGreaterThan(-1)
    expect(html.indexOf('<body')).toBeGreaterThan(html.indexOf("localStorage.getItem('portfolio-theme')"))
  })
})
