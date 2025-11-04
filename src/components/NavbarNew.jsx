/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { styled } from '@mui/material/styles';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Nav = styled('nav')(({ scrolled }) => ({
  position: 'fixed',
  width: '100%',
  top: 0,
  zIndex: 50,
  transition: 'all 0.5s',
  backgroundColor: scrolled ? 'rgba(3, 0, 20, 0.8)' : 'transparent',
  backdropFilter: scrolled ? 'blur(10px)' : 'none',
}));

const NavContainer = styled('div')(({ theme }) => ({
  margin: '0 auto',
  padding: '0 16px',
  '@media (min-width: 640px)': {
    padding: '0 24px',
  },
  '@media (min-width: 1024px)': {
    padding: '0 5%',
  },
}));

const NavContent = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  height: '64px',
}));

const Logo = styled('a')(({ theme }) => ({
  fontSize: '20px',
  fontWeight: 'bold',
  background: 'linear-gradient(to right, #a855f7, #6366f1)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  textDecoration: 'none',
  cursor: 'pointer',
}));

const DesktopNav = styled('div')(({ theme }) => ({
  display: 'none',
  '@media (min-width: 768px)': {
    display: 'block',
  },
}));

const NavLinks = styled('div')(({ theme }) => ({
  marginLeft: '32px',
  display: 'flex',
  alignItems: 'center',
  gap: '32px',
}));

const NavLink = styled('a')(({ active }) => ({
  position: 'relative',
  padding: '4px 8px',
  fontSize: '14px',
  fontWeight: 500,
  textDecoration: 'none',
  cursor: 'pointer',
  '& .link-text': {
    position: 'relative',
    zIndex: 10,
    transition: 'colors 0.3s',
    background: active ? 'linear-gradient(to right, #6366f1, #a855f7)' : 'transparent',
    WebkitBackgroundClip: active ? 'text' : 'unset',
    WebkitTextFillColor: active ? 'transparent' : '#e2d3fd',
    fontWeight: active ? 600 : 500,
  },
  '& .underline': {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: '100%',
    height: '2px',
    background: 'linear-gradient(to right, #6366f1, #a855f7)',
    transform: active ? 'scaleX(1)' : 'scaleX(0)',
    transformOrigin: 'left',
    transition: 'transform 0.3s',
  },
  '&:hover .link-text': {
    color: 'white',
  },
  '&:hover .underline': {
    transform: 'scaleX(1)',
  },
}));

const MobileMenuButton = styled('button')(({ theme }) => ({
  position: 'relative',
  padding: '8px',
  color: '#e2d3fd',
  transition: 'all 0.3s ease-in-out',
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  '@media (min-width: 768px)': {
    display: 'none',
  },
  '&:hover': {
    color: 'white',
  },
}));

const MobileMenu = styled(motion.div)(({ theme }) => ({
  position: 'fixed',
  inset: 0,
  top: '64px',
  height: '40%',
  backgroundColor: '#030014',
  transition: 'all 0.3s ease-in-out',
  '@media (min-width: 768px)': {
    display: 'none',
  },
}));

const MobileMenuContent = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  height: '100%',
}));

const MobileLinks = styled('div')(({ theme }) => ({
  padding: '24px 16px',
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
  flex: 1,
}));

const MobileLink = styled(motion.a)(({ active }) => ({
  display: 'block',
  padding: '12px 16px',
  fontSize: '18px',

  transition: 'all 0.3s ease',
  background: active ? 'linear-gradient(to right, #6366f1, #a855f7)' : 'transparent',
  WebkitBackgroundClip: active ? 'text' : 'unset',
  WebkitTextFillColor: active ? 'transparent' : '#e2d3fd',
  fontWeight: active ? 600 : 500,
  textDecoration: 'none',
  cursor: 'pointer',
  '&:hover': {
    color: 'white',
  },
}));

const NavbarNew = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('Home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = ['Home', 'About', 'Portofolio', 'Contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 150 && rect.bottom >= 150;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const navItems = ['Home', 'About', 'Portfolio', 'Contact'];

  return (
    <Nav scrolled={scrolled}>
      <NavContainer>
        <NavContent>
          <Logo href="#Home">Pavanesh Guggilapu</Logo>
          
          <DesktopNav>
            <NavLinks>
              {navItems.map((item) => (
                <NavLink
                  key={item}
                  onClick={() => scrollToSection(item)}
                  active={activeSection === item}
                >
                  <span className="link-text">{item}</span>
                  <span className="underline" />
                </NavLink>
              ))}
            </NavLinks>
          </DesktopNav>

          <MobileMenuButton onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </MobileMenuButton>
        </NavContent>
      </NavContainer>

      <AnimatePresence>
        {mobileMenuOpen && (
          <MobileMenu
            initial={{ opacity: 0, y: -100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -100 }}
            transition={{ duration: 0.3 }}
          >
            <MobileMenuContent>
              <MobileLinks>
                {navItems.map((item, index) => (
                  <MobileLink
                    key={item}
                    onClick={() => scrollToSection(item)}
                    active={activeSection === item}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    {item}
                  </MobileLink>
                ))}
              </MobileLinks>
            </MobileMenuContent>
          </MobileMenu>
        )}
      </AnimatePresence>
    </Nav>
  );
};

export default NavbarNew;