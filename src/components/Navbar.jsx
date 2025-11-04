/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { styled } from '@mui/material/styles';
import { motion } from 'framer-motion';

const NavbarContainer = styled('nav')(({ theme, scrolled }) => ({
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  zIndex: 1000,
  padding: '20px 80px',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  backgroundColor: scrolled ? 'rgba(10, 10, 15, 0.8)' : 'transparent',
  backdropFilter: scrolled ? 'blur(10px)' : 'none',
  transition: 'all 0.3s ease',
  '@media (max-width: 768px)': {
    padding: '16px 20px',
  },
}));

const Logo = styled(Link)(({ theme }) => ({
  fontSize: '24px',
  fontWeight: 700,
  background: 'linear-gradient(135deg, #8b5cf6 0%, #06b6d4 100%)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  textDecoration: 'none',
  cursor: 'pointer',
}));

const NavLinks = styled('div')(({ theme }) => ({
  display: 'flex',
  gap: '48px',
  '@media (max-width: 768px)': {
    gap: '24px',
  },
}));

const NavLink = styled('a')(({ theme, active }) => ({
  color: active ? '#8b5cf6' : '#a1a1aa',
  textDecoration: 'none',
  fontSize: '16px',
  fontWeight: 500,
  cursor: 'pointer',
  transition: 'color 0.3s ease',
  position: 'relative',
  '&:hover': {
    color: '#8b5cf6',
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    bottom: '-5px',
    left: 0,
    width: active ? '100%' : '0',
    height: '2px',
    background: 'linear-gradient(90deg, #8b5cf6 0%, #06b6d4 100%)',
    transition: 'width 0.3s ease',
  },
  '&:hover::after': {
    width: '100%',
  },
}));

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = ['home', 'about', 'portfolio', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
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
    }
  };

  return (
    <NavbarContainer scrolled={scrolled}>
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Logo to="/">Abhishek Ganvir</Logo>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <NavLinks>
          <NavLink
            onClick={() => scrollToSection('home')}
            active={activeSection === 'home'}
          >
            Home
          </NavLink>
          <NavLink
            onClick={() => scrollToSection('about')}
            active={activeSection === 'about'}
          >
            About
          </NavLink>
          <NavLink
            onClick={() => scrollToSection('portfolio')}
            active={activeSection === 'portfolio'}
          >
            Portfolio
          </NavLink>
          <NavLink
            onClick={() => scrollToSection('contact')}
            active={activeSection === 'contact'}
          >
            Contact
          </NavLink>
        </NavLinks>
      </motion.div>
    </NavbarContainer>
  );
};

export default Navbar;