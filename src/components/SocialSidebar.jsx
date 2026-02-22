import styled from 'styled-components'

const Wrapper = styled.aside`
  display: none;

  @media (min-width: 1080px) {
    display: block;
    position: fixed;
    left: 2.7rem;
    bottom: 0;
  }
`

const List = styled.ul`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.15rem;

  &::after {
    content: '';
    margin-top: 0.65rem;
    width: 1px;
    height: 104px;
    background: ${({ theme }) => theme.colors.textSecondary};
  }
`

const Link = styled.a`
  display: inline-flex;
  color: ${({ theme }) => theme.colors.textSecondary};

  &:hover {
    color: ${({ theme }) => theme.colors.accent};
    transform: translateY(-3px);
  }
`

const links = [
  {
    name: 'GitHub',
    href: 'https://github.com/',
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 0C5.37 0 0 5.38 0 12.02c0 5.31 3.44 9.8 8.2 11.39.6.11.82-.26.82-.58 0-.29-.01-1.24-.02-2.25-3.34.73-4.05-1.42-4.05-1.42-.55-1.39-1.33-1.77-1.33-1.77-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.08 1.84 2.82 1.31 3.5 1 .11-.79.42-1.31.76-1.62-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.24-3.22-.12-.31-.54-1.55.12-3.22 0 0 1.01-.33 3.3 1.23.96-.27 1.99-.41 3.01-.41 1.02 0 2.05.14 3.01.41 2.29-1.56 3.3-1.23 3.3-1.23.66 1.67.24 2.91.12 3.22.77.84 1.24 1.91 1.24 3.22 0 4.63-2.8 5.65-5.48 5.95.43.37.82 1.1.82 2.22 0 1.6-.01 2.89-.01 3.28 0 .32.22.7.83.58A12.03 12.03 0 0 0 24 12.02C24 5.38 18.63 0 12 0Z" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/',
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M4.98 3.5C4.98 5 3.77 6.2 2.27 6.2S-.44 5-.44 3.5 0.77.8 2.27.8 4.98 2 4.98 3.5ZM0 8.1h4.5V24H0V8.1Zm7.2 0h4.3v2.2h.1c.6-1.1 2.1-2.2 4.3-2.2 4.6 0 5.4 3 5.4 7V24h-4.5v-7.8c0-1.9 0-4.3-2.6-4.3-2.7 0-3.1 2.1-3.1 4.2V24H7.2V8.1Z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://instagram.com/arbazsheikh97821',
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm0 1.9A3.9 3.9 0 0 0 3.9 7.8v8.4a3.9 3.9 0 0 0 3.9 3.9h8.4a3.9 3.9 0 0 0 3.9-3.9V7.8a3.9 3.9 0 0 0-3.9-3.9H7.8Zm8.9 1.4a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.9a3.1 3.1 0 1 0 0 6.2 3.1 3.1 0 0 0 0-6.2Z" />
      </svg>
    ),
  },
  {
    name: 'Twitter',
    href: 'https://twitter.com/',
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.9 2H22l-6.8 7.8L23 22h-6.2l-4.8-6.2L6.7 22H3.6l7.3-8.4L1 2h6.4l4.3 5.7L18.9 2Zm-1.1 18h1.7L6.6 3.9H4.8L17.8 20Z" />
      </svg>
    ),
  },
]

function SocialSidebar() {
  return (
    <Wrapper>
      <List>
        {links.map((link) => (
          <li key={link.name}>
            <Link href={link.href} target="_blank" rel="noreferrer" aria-label={link.name}>
              {link.icon}
            </Link>
          </li>
        ))}
      </List>
    </Wrapper>
  )
}

export default SocialSidebar