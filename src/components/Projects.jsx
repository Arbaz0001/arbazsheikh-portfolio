import styled from 'styled-components'
import projects from '../data/projects'

const Section = styled.section`
  padding: 5.5rem 0;
`

const Heading = styled.h2`
  display: flex;
  align-items: center;
  gap: 0.85rem;
  font-size: clamp(1.5rem, 4vw, 2rem);

  &::before {
    content: '04.';
    color: ${({ theme }) => theme.colors.accent};
    font-size: 1rem;
  }
`

const Grid = styled.div`
  margin-top: 1.8rem;
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`

const Card = styled.article`
  background: ${({ theme }) => theme.colors.navyLight};
  border-radius: ${({ theme }) => theme.radius};
  padding: 1.3rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  min-height: 240px;
  transition: transform 0.25s ease, box-shadow 0.25s ease;

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 14px 26px rgba(2, 12, 27, 0.45);
  }
`

const Title = styled.h3`
  font-size: 1.2rem;

  a:hover {
    color: ${({ theme }) => theme.colors.accent};
  }
`

const Description = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
`

const TechList = styled.ul`
  margin-top: auto;
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem 0.8rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.82rem;
`

const Links = styled.div`
  margin-top: 0.7rem;
  display: flex;
  gap: 0.9rem;
`

const Link = styled.a`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.textLight};

  &:hover {
    color: ${({ theme }) => theme.colors.accent};
  }
`

function Projects() {
  return (
    <Section id="projects" data-reveal>
      <Heading>Some Things I’ve Built</Heading>
      <Grid>
        {projects.map((project) => (
          <Card key={project.title}>
            <Title>
              <a href={project.liveUrl} target="_blank" rel="noreferrer">
                {project.title}
              </a>
            </Title>
            <Description>{project.description}</Description>
            <TechList>
              {project.tech.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </TechList>
            <Links>
              <Link href={project.liveUrl} target="_blank" rel="noreferrer">
                Live
              </Link>
              <Link href={project.sourceUrl} target="_blank" rel="noreferrer">
                Code
              </Link>
            </Links>
          </Card>
        ))}
      </Grid>
    </Section>
  )
}

export default Projects
