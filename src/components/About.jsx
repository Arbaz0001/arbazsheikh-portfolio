import styled from 'styled-components'
import profileImage from '../assets/arbaz.png'

const Section = styled.section`
  padding: 5.5rem 0;
`

const Heading = styled.h2`
  display: flex;
  align-items: center;
  gap: 0.85rem;
  font-size: clamp(1.5rem, 4vw, 2rem);
  white-space: nowrap;

  &::before {
    content: '01.';
    color: ${({ theme }) => theme.colors.accent};
    font-size: 1rem;
    font-family: ${({ theme }) => theme.mono};
  }

  &::after {
    content: '';
    width: min(320px, 32vw);
    height: 1px;
    background: rgba(136, 146, 176, 0.35);
    margin-left: 0.75rem;
  }
`

const Content = styled.div`
  margin-top: 1.6rem;
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;

  @media (min-width: 900px) {
    grid-template-columns: minmax(0, 1.3fr) minmax(220px, 300px);
    gap: 3rem;
    align-items: start;
  }
`

const Copy = styled.div`
  max-width: 690px;
`

const Text = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: 1rem;
  font-size: clamp(1rem, 1.4vw, 1.15rem);
`

const Highlight = styled.span`
  color: ${({ theme }) => theme.colors.accent};
`



const ImageWrap = styled.div`
  width: min(72vw, 300px);
  margin: 0 auto;
  position: relative;

  @media (min-width: 900px) {
    width: min(28vw, 300px);
  }
`

const ImageFrame = styled.div`
  position: relative;
  border-radius: ${({ theme }) => theme.radius};
  overflow: hidden;
  background: ${({ theme }) => theme.colors.navyLight};

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: rgba(100, 255, 218, 0.28);
    mix-blend-mode: screen;
    z-index: 2;
    transition: background 0.25s ease;
  }

  &:hover::before {
    background: rgba(100, 255, 218, 0.08);
  }
`

const ImageOutline = styled.div`
  position: absolute;
  inset: 14px -14px -14px 14px;
  border: 2px solid ${({ theme }) => theme.colors.accent};
  border-radius: ${({ theme }) => theme.radius};
  z-index: 0;
`

const Image = styled.img`
  position: relative;
  z-index: 1;
  width: 100%;
  height: auto;
  display: block;
  filter: grayscale(0.25) contrast(1.03);
`

function About() {

  return (
    <Section id="about" data-reveal>
      <Heading>About Me</Heading>
      <Content>
        <Copy>
          <Text>
            Hello! My name is Arbaz and I enjoy creating things that live on
            the internet. I build clean, responsive user interfaces with strong
            focus on accessibility and performance.
          </Text>
          <Text>
            I have worked on web products across <Highlight>agency</Highlight>,{' '}
            <Highlight>startup</Highlight>, and <Highlight>product</Highlight>{' '}
            teams. My current focus is shipping reliable and scalable digital
            experiences.
          </Text>

        </Copy>

        <ImageWrap>
          <ImageFrame>
            <Image src={profileImage} alt="Arbaz Sheikh" />
          </ImageFrame>
          <ImageOutline />
        </ImageWrap>
      </Content>
    </Section>
  )
}

export default About
