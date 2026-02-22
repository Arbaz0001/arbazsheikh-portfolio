import styled from 'styled-components'

const Wrapper = styled.footer`
  padding: 1.5rem;
  text-align: center;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.85rem;
`

const Link = styled.a`
  color: ${({ theme }) => theme.colors.textSecondary};

  &:hover {
    color: ${({ theme }) => theme.colors.accent};
  }
`

function Footer() {
  return (
    <Wrapper>
      <p>
        Built with React & Styled Components by{' '}
        <Link href="#hero">Arbaz Sheikh</Link>
      </p>
    </Wrapper>
  )
}

export default Footer