import styled from 'styled-components'

const Wrapper = styled.aside`
  display: none;

  @media (min-width: 1080px) {
    display: block;
    position: fixed;
    right: 2.7rem;
    bottom: 0;
  }
`

const EmailLink = styled.a`
  writing-mode: vertical-rl;
  text-orientation: mixed;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.74rem;
  font-family: ${({ theme }) => theme.mono};
  letter-spacing: 0.14em;

  &:hover {
    color: ${({ theme }) => theme.colors.accent};
    transform: translateY(-3px);
  }

  &::after {
    content: '';
    display: block;
    margin: 1rem auto 0;
    width: 1px;
    height: 104px;
    background: ${({ theme }) => theme.colors.textSecondary};
  }
`

function EmailSidebar() {
  return (
    <Wrapper>
      <EmailLink href="mailto:arbazsheikh97821@gmail.com">
        arbazsheikh97821@gmail.com
      </EmailLink>
    </Wrapper>
  )
}

export default EmailSidebar