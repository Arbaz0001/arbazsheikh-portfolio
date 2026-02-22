import styled from 'styled-components'

const Section = styled.section`
  min-height: calc(100vh - 72px);
  display: flex;
  align-items: center;
  padding-top: 1rem;

  @media (min-width: 768px) {
    min-height: calc(100vh - 84px);
  }
`

const TextContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`

const Intro = styled.p`
  color: ${({ theme }) => theme.colors.accent};
  font-size: 0.88rem;
  letter-spacing: 0.01em;
  font-family: ${({ theme }) => theme.mono};
`

const Title = styled.h1`
  font-size: clamp(2.4rem, 9vw, 5rem);
  line-height: 1.02;
  letter-spacing: -0.02em;
`

const Subtitle = styled.h2`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: clamp(2rem, 8vw, 4.6rem);
  line-height: 1.02;
  letter-spacing: -0.02em;
`

const Description = styled.p`
  margin-top: 1.1rem;
  max-width: 570px;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: clamp(1rem, 1.6vw, 1.3rem);
`

const CtaButton = styled.a`
  width: fit-content;
  margin-top: 1.5rem;
  border: 1px solid ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.accent};
  border-radius: ${({ theme }) => theme.radius};
  padding: 1rem 1.7rem;
  font-family: ${({ theme }) => theme.mono};

  &:hover {
    transform: translateY(-3px);
    background: rgba(100, 255, 218, 0.1);
  }
`

function Hero() {
  return (
    <Section id="hero" data-reveal>
      <TextContent>
        <Intro>Hi, my name is</Intro>
        <Title>Arbaz Sheikh.</Title>
        <Subtitle>I build things for the web.</Subtitle>
        <Description>
          I am a software developer focused on building modern, responsive, and
          accessible web products with clean user experiences.
        </Description>
        <CtaButton href="#projects">Check out my work</CtaButton>
      </TextContent>
    </Section>
  )
}

export default Hero
