import { useState } from 'react'
import styled from 'styled-components'
import jobs from '../data/jobs'

const Section = styled.section`
  padding: 5.5rem 0;
`

const Heading = styled.h2`
  display: flex;
  align-items: center;
  gap: 0.85rem;
  font-size: clamp(1.5rem, 4vw, 2rem);

  &::before {
    content: '02.';
    color: ${({ theme }) => theme.colors.accent};
    font-size: 1rem;
  }
`

const Layout = styled.div`
  margin-top: 1.8rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  @media (min-width: 768px) {
    flex-direction: row;
    align-items: flex-start;
    gap: 2rem;
  }
`

const Tabs = styled.div`
  display: flex;
  overflow-x: auto;
  border-bottom: 1px solid rgba(136, 146, 176, 0.35);

  @media (min-width: 768px) {
    flex-direction: column;
    min-width: 200px;
    border-bottom: none;
    border-left: 1px solid rgba(136, 146, 176, 0.35);
  }
`

const TabButton = styled.button`
  border: none;
  border-bottom: 2px solid transparent;
  background: transparent;
  color: ${({ theme, $active }) =>
    $active ? theme.colors.accent : theme.colors.textSecondary};
  padding: 0.78rem 1rem;
  text-align: left;
  white-space: nowrap;
  cursor: pointer;

  &:hover {
    color: ${({ theme }) => theme.colors.accent};
    background: rgba(100, 255, 218, 0.06);
  }

  @media (min-width: 768px) {
    border-bottom: none;
    border-left: 2px solid
      ${({ theme, $active }) => ($active ? theme.colors.accent : 'transparent')};
    margin-left: -1px;
    width: 100%;
  }
`

const Content = styled.div`
  max-width: 620px;
`

const Role = styled.h3`
  font-size: 1.2rem;
  font-weight: 600;

  span {
    color: ${({ theme }) => theme.colors.accent};
  }
`

const Range = styled.p`
  margin-top: 0.35rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.9rem;
`

const Points = styled.ul`
  margin-top: 1rem;
  display: grid;
  gap: 0.8rem;
`

const Point = styled.li`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.95rem;

  &::before {
    content: '▹';
    color: ${({ theme }) => theme.colors.accent};
    margin-right: 0.55rem;
  }
`

function Experience() {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const activeJob = jobs[selectedIndex]

  return (
    <Section id="experience" data-reveal>
      <Heading>Where I’ve Worked</Heading>
      <Layout>
        <Tabs role="tablist" aria-label="Experience Tabs">
          {jobs.map((job, index) => (
            <TabButton
              key={job.company}
              $active={selectedIndex === index}
              onClick={() => setSelectedIndex(index)}
              role="tab"
              aria-selected={selectedIndex === index}
            >
              {job.company}
            </TabButton>
          ))}
        </Tabs>

        <Content>
          <Role>
            {activeJob.role} <span>@ {activeJob.company}</span>
          </Role>
          <Range>{activeJob.range}</Range>
          <Points>
            {activeJob.points.map((point) => (
              <Point key={point}>{point}</Point>
            ))}
          </Points>
        </Content>
      </Layout>
    </Section>
  )
}

export default Experience