import { useEffect, useState } from 'react'
import styled from 'styled-components'

const Nav = styled.nav`
  position: sticky;
  top: 0;
  z-index: 50;
  backdrop-filter: blur(10px);
  background: rgba(10, 25, 47, 0.82);
  border-bottom: 1px solid rgba(17, 34, 64, 0.55);
`

const NavInner = styled.div`
  width: min(100%, 1100px);
  margin: 0 auto;
  height: 72px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 1.6rem;

  @media (min-width: 768px) {
    height: 84px;
    padding: 0 4.2rem;
  }

  @media (min-width: 1080px) {
    padding: 0 6.4rem;
  }
`

const Logo = styled.a`
  width: 44px;
  height: 50px;
  display: grid;
  place-items: center;
  position: relative;
  color: ${({ theme }) => theme.colors.accent};
  font-family: ${({ theme }) => theme.mono};

  &:hover {
    color: ${({ theme }) => theme.colors.textLight};
  }
`

const LogoIcon = styled.svg`
  width: 100%;
  height: 100%;
  display: block;
`

const LogoText = styled.span`
  position: absolute;
  font-size: 1rem;
  font-weight: 700;
  line-height: 1;
`

const Menu = styled.ul`
  display: flex;
  align-items: center;
  gap: 1rem;

  .menu-link {
    display: none;
  }

  .resume-item {
    display: block;
  }

  @media (min-width: 768px) {
    gap: 1.5rem;

    .menu-link {
      display: block;
    }
  }
`

const MenuToggle = styled.button`
  border: none;
  background: transparent;
  color: ${({ theme }) => theme.colors.accent};
  width: 40px;
  height: 40px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  @media (min-width: 768px) {
    display: none;
  }
`

const MobileOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(2, 12, 27, 0.65);
  opacity: ${({ $open }) => ($open ? 1 : 0)};
  pointer-events: ${({ $open }) => ($open ? 'auto' : 'none')};
  transition: opacity 0.24s ease;
`

const MobileDrawer = styled.aside`
  position: fixed;
  top: 0;
  right: 0;
  height: 100vh;
  width: min(78vw, 320px);
  background: ${({ theme }) => theme.colors.navyLight};
  border-left: 1px solid rgba(136, 146, 176, 0.2);
  transform: translateX(${({ $open }) => ($open ? '0%' : '100%')});
  transition: transform 0.24s ease;
  padding: 6rem 1.5rem 2rem;
  display: grid;
  align-content: start;
  gap: 1.1rem;

  @media (min-width: 768px) {
    display: none;
  }
`

const MobileLink = styled.a`
  color: ${({ theme }) => theme.colors.textLight};
  font-family: ${({ theme }) => theme.mono};
  font-size: 0.94rem;

  span {
    color: ${({ theme }) => theme.colors.accent};
    margin-right: 0.45rem;
  }

  &:hover {
    color: ${({ theme }) => theme.colors.accent};
  }
`

const MenuItem = styled.a`
  color: ${({ theme }) => theme.colors.textLight};
  font-size: 0.84rem;
  font-family: ${({ theme }) => theme.mono};

  span {
    color: ${({ theme }) => theme.colors.accent};
    margin-right: 0.35rem;
    font-size: 0.76rem;
  }

  &:hover {
    color: ${({ theme }) => theme.colors.accent};
  }
`

const ResumeButton = styled.a`
  border: 1px solid ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.accent};
  border-radius: ${({ theme }) => theme.radius};
  padding: 0.6rem 1rem;
  font-size: 0.85rem;
  font-family: ${({ theme }) => theme.mono};

  &:hover {
    transform: translateY(-2px);
    background: rgba(100, 255, 218, 0.1);
  }
`

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Work', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <Nav>
      <NavInner>
        <Logo href="#hero" aria-label="Go to top">
          <LogoIcon viewBox="0 0 84 96" fill="none" aria-hidden="true">
            <path
              d="M42 2L77 22V74L42 94L7 74V22L42 2Z"
              stroke="currentColor"
              strokeWidth="4"
            />
          </LogoIcon>
          <LogoText>A</LogoText>
        </Logo>
        <MenuToggle
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((previous) => !previous)}
        >
          {menuOpen ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M18.3 5.71 12 12l6.3 6.29-1.41 1.41L10.59 13.4 4.29 19.7 2.88 18.3 9.17 12 2.88 5.71 4.29 4.3l6.3 6.29 6.3-6.29z" />
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M4 7h16v2H4V7Zm0 8h16v2H4v-2Zm5-4h11v2H9v-2Z" />
            </svg>
          )}
        </MenuToggle>
        <Menu>
          {navItems.map((item, index) => (
            <li className="menu-link" key={item.label}>
              <MenuItem href={item.href}>
                <span>{`0${index + 1}.`}</span>
                {item.label}
              </MenuItem>
            </li>
          ))}
          <li className="resume-item">
            <ResumeButton href="/resume.pdf" target="_blank" rel="noreferrer">
              Resume
            </ResumeButton>
          </li>
        </Menu>
      </NavInner>
      <MobileOverlay $open={menuOpen} onClick={closeMenu} />
      <MobileDrawer $open={menuOpen} aria-hidden={!menuOpen}>
        {navItems.map((item, index) => (
          <MobileLink key={item.label} href={item.href} onClick={closeMenu}>
            <span>{`0${index + 1}.`}</span>
            {item.label}
          </MobileLink>
        ))}
        <ResumeButton
          href="/resume.pdf"
          target="_blank"
          rel="noreferrer"
          onClick={closeMenu}
        >
          Resume
        </ResumeButton>
      </MobileDrawer>
    </Nav>
  )
}

export default Navbar
