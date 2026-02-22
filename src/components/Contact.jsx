import styled from 'styled-components'

const Section = styled.section`
  padding: 5.5rem 0 6.5rem;
  text-align: center;
  max-width: 620px;
  margin: 0 auto;
`

const Overline = styled.p`
  color: ${({ theme }) => theme.colors.accent};
  font-size: 0.9rem;
`

const Heading = styled.h2`
  margin-top: 0.85rem;
  font-size: clamp(1.8rem, 6vw, 2.8rem);
`

const Text = styled.p`
  margin-top: 0.9rem;
  color: ${({ theme }) => theme.colors.textSecondary};
`

const Button = styled.a`
  display: inline-block;
  margin-top: 1.6rem;
  border: 1px solid ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.accent};
  border-radius: ${({ theme }) => theme.radius};
  padding: 0.88rem 1.45rem;

  &:hover {
    transform: translateY(-3px);
    background: rgba(100, 255, 218, 0.1);
  }
`

function Contact() {
  return (
    <Section id="contact" data-reveal>
      <Overline>07. What's Next?</Overline>
      <Heading>Get In Touch</Heading>
      <Text>
        I am currently open to opportunities and collaborations. If you have a
        role, project, or idea in mind, I would love to hear from you.
      </Text>
      <Button
        href="https://wa.me/919782711912?text=Hi%20Arbaz%2C%20I%20want%20to%20connect%20with%20you."
        target="_blank"
        rel="noreferrer"
      >
        Say Hello
      </Button>
    </Section>
  )
}

export default Contact
