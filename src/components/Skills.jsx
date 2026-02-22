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
    content: '05.';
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

const SkillGroups = styled.div`
  margin-top: 2rem;
  display: grid;
  gap: 1.5rem;
  max-width: 900px;
`

const SkillGroup = styled.article`
  border-left: 2px solid rgba(100, 255, 218, 0.3);
  padding-left: 1rem;
`

const SkillGroupTitle = styled.h3`
  font-size: 1rem;
  color: ${({ theme }) => theme.colors.textLight};
  margin-bottom: 0.65rem;
`

const SkillsList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.7rem;
  align-items: center;
`

const Skill = styled.li`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  color: ${({ theme }) => theme.colors.accent};
  font-size: 0.92rem;
  background: rgba(100, 255, 218, 0.12);
  border: 1px solid rgba(100, 255, 218, 0.3);
  border-radius: 20px;
  padding: 0.5rem 0.85rem;
  font-family: ${({ theme }) => theme.mono};

  &::before {
    content: '●';
    font-size: 0.45rem;
  }
`

function Skills() {
  const skillGroups = [
    {
      title: 'Frontend Technology',
      items: ['HTML5', 'CSS3', 'JavaScript'],
    },
    {
      title: 'Programming Language',
      items: ['Core Java'],
    },
    {
      title: 'Libraries & Frameworks',
      items: ['React.js', 'Next.js', 'Bootstrap 5', 'Tailwind CSS', 'Node.js'],
    },
    {
      title: 'Tools & Platforms',
      items: [
        'Git & GitHub',
        'Visual Studio Code',
        'Render',
        'Vercel',
        'Hostinger',
        'AWS',
      ],
    },
  ]

  return (
    <Section id="skills" data-reveal>
      <Heading>Skills</Heading>
      <SkillGroups>
        {skillGroups.map((group) => (
          <SkillGroup key={group.title}>
            <SkillGroupTitle>{group.title}</SkillGroupTitle>
            <SkillsList>
              {group.items.map((item) => (
                <Skill key={item}>{item}</Skill>
              ))}
            </SkillsList>
          </SkillGroup>
        ))}
      </SkillGroups>
    </Section>
  )
}

export default Skills
