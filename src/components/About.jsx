/* eslint-disable no-unused-vars */
import React, { useEffect } from 'react';
import { styled } from '@mui/material/styles';
import { Button } from '@mui/material';
import { motion } from 'framer-motion';
import AOS from 'aos';
import { Download, Code, Award, Globe, ArrowRight } from 'lucide-react';

const AboutSection = styled('section')(({ theme }) => ({
  minHeight: '100vh',
  padding: '120px 80px',
  background: 'transparent',
  position: 'relative',
  '@media (max-width: 968px)': {
    padding: '80px 40px',
  },
}));

const Container = styled('div')(({ theme }) => ({
  maxWidth: '1400px',
  margin: '0 auto',
}));

const SectionTitle = styled(motion.h2)(({ theme }) => ({
  fontSize: '3.5rem',
  fontWeight: 700,
  textAlign: 'center',
  marginBottom: '24px',
  background: 'linear-gradient(135deg, #8b5cf6 0%, #06b6d4 100%)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  '@media (max-width: 768px)': {
    fontSize: '2.5rem',
  },
}));

const AboutContent = styled('div')(({ theme }) => ({
  textAlign: 'center',
  maxWidth: '900px',
  margin: '0 auto 60px',
}));

const Description = styled(motion.p)(({ theme }) => ({
  fontSize: '1.125rem',
  color: '#a1a1aa',
  lineHeight: 1.8,
  marginBottom: '32px',
}));

const ButtonGroup = styled(motion.div)(({ theme }) => ({
  display: 'flex',
  gap: '16px',
  justifyContent: 'center',
  '@media (max-width: 480px)': {
    flexDirection: 'column',
    alignItems: 'center',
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

const StatsGrid = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  gap: '32px',
  marginTop: '80px',
  '@media (max-width: 968px)': {
    gridTemplateColumns: '1fr',
    gap: '24px',
  },
}));

const StatCard = styled(motion.div)(({ theme }) => ({
  background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.05) 0%, rgba(6, 182, 212, 0.05) 100%)',
  border: '1px solid rgba(139, 92, 246, 0.2)',
  borderRadius: '24px',
  padding: '40px 32px',
  position: 'relative',
  overflow: 'hidden',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-8px)',
    borderColor: '#8b5cf6',
    boxShadow: '0 20px 40px rgba(139, 92, 246, 0.2)',
    '& $ArrowIcon': {
      transform: 'translate(4px, -4px)',
      opacity: 1,
    },
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '3px',
    background: 'linear-gradient(90deg, #8b5cf6 0%, #06b6d4 100%)',
  },
}));

const IconWrapper = styled('div')(({ theme }) => ({
  width: '56px',
  height: '56px',
  borderRadius: '16px',
  background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(6, 182, 212, 0.1) 100%)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: '24px',
  color: '#8b5cf6',
}));

const StatNumber = styled('h3')(({ theme }) => ({
  fontSize: '3rem',
  fontWeight: 700,
  color: '#ffffff',
  marginBottom: '12px',
}));

const StatTitle = styled('h4')(({ theme }) => ({
  fontSize: '1.125rem',
  fontWeight: 600,
  color: '#ffffff',
  marginBottom: '8px',
  textTransform: 'uppercase',
  letterSpacing: '1px',
}));

const StatDescription = styled('p')(({ theme }) => ({
  fontSize: '0.9rem',
  color: '#71717a',
  lineHeight: 1.6,
}));

const ArrowIcon = styled(ArrowRight)(({ theme }) => ({
  position: 'absolute',
  top: '24px',
  right: '24px',
  opacity: 0,
  transition: 'all 0.3s ease',
}));

const About = () => {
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
    <AboutSection id="About">
      <Container>
        <SectionTitle
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          About Me
        </SectionTitle>
        <AboutContent>
          <Description
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Hello, I'm <strong style={{ color: '#8b5cf6' }}>Pavanesh Guggilapu</strong> passionate about building smart and scalable web & mobile applications. I've completed a full-stack development course and constantly explore new technologies to refine my skills. Focused on continuous learning, I aim to transition into the IT industry by 2027 and eventually move towards AI and data science.
          </Description>
          <ButtonGroup
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <PrimaryButton
              startIcon={<Download size={18} />}
              href="https://drive.google.com/file/d/1XcQ-XNlVNSUMhZcmvFBZqGn3QIEKXFEh/view?usp=drive_link"
            >
              Download CV
            </PrimaryButton>
            <SecondaryButton
              startIcon={<Code size={18} />}
              onClick={() => scrollToSection('Portfolio')}
            >
              View Projects
            </SecondaryButton>
          </ButtonGroup>
        </AboutContent>

        <StatsGrid>
          <StatCard
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <ArrowIcon size={24} />
            <IconWrapper>
              <Code size={28} />
            </IconWrapper>
            <StatNumber>4</StatNumber>
            <StatTitle>Total Projects</StatTitle>
            <StatDescription>Innovative web & mobile solutions crafted</StatDescription>
          </StatCard>

          <StatCard
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <ArrowIcon size={24} />
            <IconWrapper>
              <Award size={28} />
            </IconWrapper>
            <StatNumber>3</StatNumber>
            <StatTitle>Certificates</StatTitle>
            <StatDescription>Professional skills validated</StatDescription>
          </StatCard>

          <StatCard
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            data-aos="fade-up"
            data-aos-delay="300"
          >
            <ArrowIcon size={24} />
            <IconWrapper>
              <Globe size={28} />
            </IconWrapper>
            <StatNumber>2</StatNumber>
            <StatTitle>Years of Experience</StatTitle>
            <StatDescription>Continuous learning journey</StatDescription>
          </StatCard>
        </StatsGrid>
      </Container>
    </AboutSection>
  );
};

export default About;