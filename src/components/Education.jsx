import styled from 'styled-components'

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
    content: '06.';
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

const EducationList = styled.div`
  margin-top: 2rem;
  display: grid;
  gap: 1.2rem;
  max-width: 720px;
`

const EducationItem = styled.article`
  border-left: 2px solid rgba(100, 255, 218, 0.35);
  padding-left: 1.1rem;
`

const Degree = styled.h3`
  font-size: 1.05rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.textLight};
`

const Institute = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.95rem;
  margin-top: 0.3rem;
`

const Duration = styled.p`
  color: ${({ theme }) => theme.colors.accent};
  font-size: 0.88rem;
  font-family: ${({ theme }) => theme.mono};
  margin-top: 0.35rem;
`

function Education() {
  const education = [
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      institute: 'University of Maharaja College',
      duration: 'Sep 2022 - May 2025',
    },
    {
      degree: 'Rajasthan Board of Secondary Education, Jaipur - 12th PCM',
      duration: 'Aug 2021 - Jul 2022',
    },
  ]

  return (
    <Section id="education" data-reveal>
      <Heading>Education</Heading>
      <EducationList>
        {education.map((item, index) => (
          <EducationItem key={index}>
            <Degree>{item.degree}</Degree>
            {item.institute && <Institute>{item.institute}</Institute>}
            <Duration>{item.duration}</Duration>
          </EducationItem>
        ))}
      </EducationList>
    </Section>
  )
}

export default Education
