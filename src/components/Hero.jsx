/* eslint-disable no-unused-vars */
import React, { useEffect } from 'react';
import { styled } from '@mui/material/styles';
import { Button, Chip } from '@mui/material';
import { motion } from 'framer-motion';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Github, Linkedin, Instagram, ExternalLink, Mail } from 'lucide-react';

const HeroSection = styled('section')(({ theme }) => ({
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  padding: '0 80px',
  background: 'linear-gradient(135deg, rgba(10, 10, 15, 1) 0%, rgba(26, 26, 46, 0.8) 50%, rgba(10, 10, 15, 1) 100%)',
  position: 'relative',
  overflow: 'hidden',
  '@media (max-width: 968px)': {
    padding: '100px 40px 60px',
    minHeight: 'auto',
  },
}));

const HeroContent = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '80px',
  maxWidth: '1400px',
  margin: '0 auto',
  width: '100%',
  alignItems: 'center',
  '@media (max-width: 968px)': {
    gridTemplateColumns: '1fr',
    gap: '40px',
  },
}));

const LeftContent = styled('div')(({ theme }) => ({
  zIndex: 2,
}));

const Badge = styled(motion.div)(({ theme }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '8px',
  padding: '8px 20px',
  backgroundColor: 'rgba(139, 92, 246, 0.1)',
  border: '1px solid rgba(139, 92, 246, 0.3)',
  borderRadius: '50px',
  marginBottom: '24px',
  color: '#8b5cf6',
  fontSize: '14px',
  fontWeight: 500,
}));

const Title = styled(motion.h1)(({ theme }) => ({
  fontSize: '4.5rem',
  fontWeight: 700,
  lineHeight: 1.2,
  marginBottom: '16px',
  color: '#ffffff',
  '@media (max-width: 768px)': {
    fontSize: '3rem',
  },
}));

const GradientText = styled('span')(({ theme }) => ({
  background: 'linear-gradient(135deg, #8b5cf6 0%, #06b6d4 100%)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  display: 'block',
}));

const Subtitle = styled(motion.p)(({ theme }) => ({
  fontSize: '1.25rem',
  color: '#a1a1aa',
  marginBottom: '12px',
  fontWeight: 400,
}));

const Description = styled(motion.p)(({ theme }) => ({
  fontSize: '1.125rem',
  color: '#71717a',
  marginBottom: '32px',
  lineHeight: 1.6,
  maxWidth: '600px',
}));

const TechBadges = styled(motion.div)(({ theme }) => ({
  display: 'flex',
  gap: '12px',
  flexWrap: 'wrap',
  marginBottom: '40px',
}));

const TechChip = styled(Chip)(({ theme }) => ({
  backgroundColor: 'rgba(255, 255, 255, 0.05)',
  color: '#ffffff',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  fontSize: '14px',
  fontWeight: 500,
  padding: '6px 4px',
  '&:hover': {
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    border: '1px solid rgba(139, 92, 246, 0.3)',
  },
}));

const ButtonGroup = styled(motion.div)(({ theme }) => ({
  display: 'flex',
  gap: '16px',
  marginBottom: '48px',
  '@media (max-width: 480px)': {
    flexDirection: 'column',
  },
}));

const PrimaryButton = styled(Button)(({ theme }) => ({
  background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
  color: '#ffffff',
  padding: '12px 32px',
  fontSize: '16px',
  fontWeight: 600,
  borderRadius: '12px',
  textTransform: 'none',
  boxShadow: '0 4px 20px rgba(139, 92, 246, 0.3)',
  transition: 'all 0.3s ease',
  '&:hover': {
    background: 'linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)',
    transform: 'translateY(-2px)',
    boxShadow: '0 6px 25px rgba(139, 92, 246, 0.4)',
  },
}));

const SecondaryButton = styled(Button)(({ theme }) => ({
  backgroundColor: 'transparent',
  color: '#8b5cf6',
  padding: '12px 32px',
  fontSize: '16px',
  fontWeight: 600,
  borderRadius: '12px',
  textTransform: 'none',
  border: '2px solid #8b5cf6',
  transition: 'all 0.3s ease',
  '&:hover': {
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    borderColor: '#a78bfa',
    transform: 'translateY(-2px)',
  },
}));

const SocialLinks = styled(motion.div)(({ theme }) => ({
  display: 'flex',
  gap: '16px',
}));

const SocialIcon = styled('a')(({ theme }) => ({
  width: '48px',
  height: '48px',
  borderRadius: '50%',
  backgroundColor: 'rgba(255, 255, 255, 0.05)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#a1a1aa',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  textDecoration: 'none',
  '&:hover': {
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    borderColor: '#8b5cf6',
    color: '#8b5cf6',
    transform: 'translateY(-3px)',
  },
}));

const RightContent = styled(motion.div)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  '@media (max-width: 968px)': {
    display: 'none',
  },
}));

const IllustrationImage = styled('img')(({ theme }) => ({
  width: '100%',
  maxWidth: '600px',
  height: 'auto',
  filter: 'drop-shadow(0 0 40px rgba(139, 92, 246, 0.3))',
}));

const Hero = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <HeroSection id="home">
      <HeroContent>
        <LeftContent>
          <Badge
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span>✨</span> Ready to Innovate
          </Badge>
          <Title
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Full Stack
            <GradientText>Developer</GradientText>
          </Title>
          <Subtitle
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Computer Science & Engg. Student
          </Subtitle>
          <Description
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            Enhancing digital experiences that are smooth, scalable, and made to impress.
          </Description>
          <TechBadges
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <TechChip label="React" />
            <TechChip label="Javascript" />
            <TechChip label="Node.js" />
            <TechChip label="PostgreSQL" />
          </TechBadges>
          <ButtonGroup
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <PrimaryButton
              endIcon={<ExternalLink size={18} />}
              onClick={() => scrollToSection('portfolio')}
            >
              Projects
            </PrimaryButton>
            <SecondaryButton
              endIcon={<Mail size={18} />}
              onClick={() => scrollToSection('contact')}
            >
              Contact
            </SecondaryButton>
          </ButtonGroup>
          <SocialLinks
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <SocialIcon href="https://github.com/FelixFelicis555" target="_blank">
              <Github size={20} />
            </SocialIcon>
            <SocialIcon href="https://www.linkedin.com/in/pavanesh-g/" target="_blank">
              <Linkedin size={20} />
            </SocialIcon>
            <SocialIcon href="https://www.instagram.com/felix_felicis555/" target="_blank">
              <Instagram size={20} />
            </SocialIcon>
          </SocialLinks>
        </LeftContent>
        <RightContent
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <IllustrationImage
            src="/download.png"
            alt="Developer workspace"
          />
        </RightContent>
      </HeroContent>
    </HeroSection>
  );
};

export default Hero;