/* eslint-disable no-unused-vars */
import React, { useEffect, useRef, useState } from 'react';
import { styled } from '@mui/material/styles';
import { motion } from 'framer-motion';
import { Sparkles, ExternalLink, Mail, Github, Linkedin, Instagram } from 'lucide-react';
import { TypeAnimation } from 'react-type-animation';
import * as THREE from 'three';

const HeroContainer = styled('div')(({ theme }) => ({
  minHeight: '100vh',
  overflow: 'hidden',
}));

const HeroContent = styled('div')(({ theme }) => ({
  position: 'relative',
  zIndex: 10,
  opacity: 1,
  transition: 'all 1s',
}));

const HeroInner = styled('div')(({ theme }) => ({
  width: '100%',
  maxWidth: '1440px',
  margin: '0 auto',
  padding: '0 5%',
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '12px',
  '@media (min-width: 1024px)': {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
}));

const LeftSection = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
  textAlign: 'left',
  order: 1,
  '@media (min-width: 640px)': {
    gap: '32px',
  },
  '@media (min-width: 1024px)': {
    width: '50%',
    order: 1,
  },
}));

const ContentWrapper = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
  paddingBottom: '12%',
  '@media (min-width: 640px)': {
    paddingBottom: 0,
    gap: '24px',
  },
}));

const Badge = styled('div')(({ theme }) => ({
  display: 'inline-block',
  animation: 'float 3s ease-in-out infinite',
  '@keyframes float': {
    '0%, 100%': { transform: 'translateY(0)' },
    '50%': { transform: 'translateY(-10px)' },
  },
}));

const BadgeInner = styled('div')(({ theme }) => ({
  position: 'relative',
}));

const BadgeGlow = styled('div')(({ theme }) => ({
  position: 'absolute',
  inset: '-2px',
  background: 'linear-gradient(to right, #6366f1, #a855f7)',
  borderRadius: '9999px',
  filter: 'blur(8px)',
  opacity: 0.3,
  transition: 'opacity 1s',
  '.group:hover &': {
    opacity: 0.5,
  },
}));

const BadgeContent = styled('div')(({ theme }) => ({
  position: 'relative',
  padding: '8px 12px',
  borderRadius: '9999px',
  backgroundColor: 'rgba(0, 0, 0, 0.4)',
  backdropFilter: 'blur(20px)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  '@media (min-width: 640px)': {
    padding: '12px 16px',
  },
}));

const BadgeText = styled('span')(({ theme }) => ({
  background: 'linear-gradient(to right, #6366f1, #a855f7)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  fontSize: '11.2px',
  fontWeight: 500,
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  '@media (min-width: 640px)': {
    fontSize: '14px',
  },
}));

const Heading = styled('h1')(({ theme }) => ({
  fontSize: '3rem',
  fontWeight: 'bold',
  lineHeight: 1.2,
  '@media (min-width: 640px)': {
    fontSize: '3.75rem',
  },
  '@media (min-width: 768px)': {
    fontSize: '3.75rem',
  },
  '@media (min-width: 1024px)': {
    fontSize: '3.75rem',
  },
  '@media (min-width: 1280px)': {
    fontSize: '4.5rem',
  },
}));

const HeadingLine1 = styled('span')(({ theme }) => ({
  position: 'relative',
  display: 'inline-block',
  background: 'linear-gradient(to right, white, #bfdbfe, #ddd6fe)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
}));

const HeadingLine2 = styled('span')(({ theme }) => ({
  position: 'relative',
  display: 'inline-block',
  marginTop: '8px',
  background: 'linear-gradient(to right, #6366f1, #a855f7)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
}));

const TypeAnimationWrapper = styled('div')(({ theme }) => ({
  height: '32px',
  display: 'flex',
  alignItems: 'center',
}));

const TypeText = styled('span')(({ theme }) => ({
  fontSize: '20px',
  background: 'linear-gradient(to right, #e5e7eb, #d1d5db)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  fontWeight: 300,
  '@media (min-width: 768px)': {
    fontSize: '24px',
  },
}));

const Cursor = styled('span')(({ theme }) => ({
  width: '3px',
  height: '24px',
  background: 'linear-gradient(to top, #6366f1, #a855f7)',
  marginLeft: '4px',
  animation: 'blink 1s infinite',
  '@keyframes blink': {
    '0%, 49%': { opacity: 1 },
    '50%, 100%': { opacity: 0 },
  },
}));

const Description = styled('p')(({ theme }) => ({
  fontSize: '16px',
  color: '#9ca3af',
  maxWidth: '672px',
  lineHeight: 1.6,
  fontWeight: 300,
  '@media (min-width: 768px)': {
    fontSize: '18px',
  },
}));

const TechBadges = styled('div')(({ theme }) => ({
  display: 'none',
  flexWrap: 'wrap',
  gap: '12px',
  '@media (min-width: 640px)': {
    display: 'flex',
  },
}));

const TechBadge = styled('div')(({ theme }) => ({
  padding: '8px 16px',
  borderRadius: '9999px',
  backgroundColor: 'rgba(255, 255, 255, 0.05)',
  backdropFilter: 'blur(4px)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  fontSize: '14px',
  color: '#d1d5db',
  transition: 'background-color 0.3s',
  '&:hover': {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
}));

const ButtonGroup = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'row',
  gap: '12px',
  width: '100%',
  justifyContent: 'flex-start',
}));

const PrimaryButton = styled('button')(({ theme }) => ({
  position: 'relative',
  width: '160px',
  textDecoration: 'none',
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  padding: 0,
  '& .glow': {
    position: 'absolute',
    inset: '-2px',
    background: 'linear-gradient(to right, #4f52c9, #8644c5)',
    borderRadius: '12px',
    opacity: 0.5,
    filter: 'blur(13px)',
    transition: 'opacity 0.7s',
  },
  '&:hover .glow': {
    opacity: 0.9,
  },
  '& .content': {
    position: 'relative',
    height: '44px',
    backgroundColor: '#030014',
    backdropFilter: 'blur(20px)',
    borderRadius: '8px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    fontSize: '14px',
    color: '#e5e7eb',
    fontWeight: 500,
    overflow: 'hidden',
    transition: 'all 0.3s',
  },
}));

const SocialLinks = styled('div')(({ theme }) => ({
  display: 'none',
  gap: '16px',
  cursor: 'pointer',
  '@media (min-width: 640px)': {
    display: 'flex',
  },
}));

const SocialButton = styled('a')(({ theme }) => ({
  position: 'relative',
  padding: '12px',
  textDecoration: 'none',
  '& .glow': {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(to right, #6366f1, #a855f7)',
    borderRadius: '12px',
    filter: 'blur(8px)',
    opacity: 0.2,
    transition: 'opacity 0.3s',
  },
  '&:hover .glow': {
    opacity: 0.4,
  },
  '& .icon-wrapper': {
    position: 'relative',
    borderRadius: '12px',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    backdropFilter: 'blur(20px)',
    padding: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    transition: 'all 0.3s',
  },
  '&:hover .icon-wrapper': {
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
}));

const RightSection = styled('div')(({ theme }) => ({
  width: '100%',
  maxWidth: '700px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  order: 2,
  padding: '16px',
  '@media (min-width: 1024px)': {
    width: '50%',
  },
}));

const CanvasWrapper = styled('div')(({ theme }) => ({
  position: 'relative',
  width: '100%',
  opacity: 0.9,
  '& .glow-bg': {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(to right, rgba(99, 102, 241, 0.1), rgba(168, 85, 247, 0.1))',
    borderRadius: '24px',
    filter: 'blur(48px)',
    transition: 'all 0.7s',
    opacity: 0.2,
  },
  '&:hover .glow-bg': {
    transform: 'scale(1)',
  },
}));

const CanvasContainer = styled('div')(({ theme }) => ({
  width: '100%',
  height: '100%',
  transition: 'all 0.5s',
  transform: 'scale(1.85)',
  '@media (min-width: 640px)': {
    transform: 'scale(1.55)',
  },
}));

const HeroNew = () => {
  const canvasRef = useRef(null);
  const [typingText] = useState('Tech');

  useEffect(() => {
    if (!canvasRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, canvasRef.current.clientWidth / canvasRef.current.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas: canvasRef.current, alpha: true, antialias: true });
    
    renderer.setSize(canvasRef.current.clientWidth, canvasRef.current.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);

    // Create particles
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 1000;
    const posArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i++) {
      posArray[i] = (Math.random() - 0.5) * 5;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.005,
      color: '#8b5cf6',
      transparent: true,
      opacity: 0.8,
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    camera.position.z = 2;

    const animate = () => {
      requestAnimationFrame(animate);
      particlesMesh.rotation.y += 0.001;
      particlesMesh.rotation.x += 0.0005;
      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!canvasRef.current) return;
      camera.aspect = canvasRef.current.clientWidth / canvasRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(canvasRef.current.clientWidth, canvasRef.current.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <HeroContainer id="Home">
      <HeroContent>
        <HeroInner>
          <LeftSection
            as={motion.div}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <ContentWrapper>
              <Badge
                as={motion.div}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <BadgeInner className="group">
                  <BadgeGlow />
                  <BadgeContent>
                    <BadgeText>
                      <Sparkles size={12} className="text-blue-400" />
                      Ready to Innovate
                    </BadgeText>
                  </BadgeContent>
                </BadgeInner>
              </Badge>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <Heading>
                  <HeadingLine1>Full Stack</HeadingLine1>
                  <br />
                  <HeadingLine2>Developer</HeadingLine2>
                </Heading>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <TypeAnimationWrapper>
                  <TypeText>{typingText}</TypeText>
                  <Cursor />
                </TypeAnimationWrapper>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                <Description>
                  Enhancing digital experiences that are smooth, scalable, and made to impress.
                </Description>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1 }}
              >
                <TechBadges>
                  <TechBadge>React</TechBadge>
                  <TechBadge>Javascript</TechBadge>
                  <TechBadge>Node.js</TechBadge>
                  <TechBadge>PostgreSQL</TechBadge>
                </TechBadges>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.2 }}
              >
                <ButtonGroup>
                  <PrimaryButton onClick={() => scrollToSection('Portfolio')}>
                    <div className="glow" />
                    <div className="content">
                      <span>Projects</span>
                      <ExternalLink size={16} />
                    </div>
                  </PrimaryButton>
                  <PrimaryButton onClick={() => scrollToSection('Contact')}>
                    <div className="glow" />
                    <div className="content">
                      <span>Contact</span>
                      <Mail size={16} />
                    </div>
                  </PrimaryButton>
                </ButtonGroup>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.4 }}
              >
                <SocialLinks>
                  <SocialButton href="https://github.com/FelixFelicis555" target="_blank">
                    <div className="glow" />
                    <div className="icon-wrapper">
                      <Github size={20} className="text-gray-400" />
                    </div>
                  </SocialButton>
                  <SocialButton href="https://www.linkedin.com/in/pavanesh-g/" target="_blank">
                    <div className="glow" />
                    <div className="icon-wrapper">
                      <Linkedin size={20} className="text-gray-400" />
                    </div>
                  </SocialButton>
                  <SocialButton href="https://www.instagram.com/felix_felicis555/" target="_blank">
                    <div className="glow" />
                    <div className="icon-wrapper">
                      <Instagram size={20} className="text-gray-400" />
                    </div>
                  </SocialButton>
                </SocialLinks>
              </motion.div>
            </ContentWrapper>
          </LeftSection>

          <RightSection
            as={motion.div}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <CanvasWrapper>
              <div className="glow-bg" />
              <CanvasContainer>
                <canvas ref={canvasRef} style={{ width: '100%', height: '100%' }} />
              </CanvasContainer>
            </CanvasWrapper>
          </RightSection>
        </HeroInner>
      </HeroContent>
    </HeroContainer>
  );
};

export default HeroNew;