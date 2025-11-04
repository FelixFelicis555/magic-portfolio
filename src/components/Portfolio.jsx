/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { styled } from '@mui/material/styles';
import { Tabs, Tab, Button } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import { useSelector } from 'react-redux';
import AOS from 'aos';
import { ExternalLink, ArrowRight, Code2, Award, Layers } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const PortfolioSection = styled('section')(({ theme }) => ({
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

const Header = styled('div')(({ theme }) => ({
  textAlign: 'center',
  marginBottom: '60px',
}));

const SectionTitle = styled(motion.h2)(({ theme }) => ({
  fontSize: '3.5rem',
  fontWeight: 700,
  marginBottom: '16px',
  background: 'linear-gradient(135deg, #8b5cf6 0%, #06b6d4 100%)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  '@media (max-width: 768px)': {
    fontSize: '2.5rem',
  },
}));

const SectionDescription = styled(motion.p)(({ theme }) => ({
  fontSize: '1.125rem',
  color: '#71717a',
  maxWidth: '700px',
  margin: '0 auto',
  lineHeight: 1.6,
}));

const StyledTabs = styled(Tabs)(({ theme }) => ({
  marginBottom: '60px',
  '& .MuiTabs-indicator': {
    backgroundColor: '#8b5cf6',
    height: '3px',
    borderRadius: '3px',
  },
  '& .MuiTabs-flexContainer': {
    justifyContent: 'center',
    gap: '48px',
  },
}));

const StyledTab = styled(Tab)(({ theme }) => ({
  color: '#71717a',
  fontSize: '1.125rem',
  fontWeight: 600,
  textTransform: 'none',
  minWidth: 'auto',
  padding: '12px 24px',
  transition: 'all 0.3s ease',
  '&.Mui-selected': {
    color: '#8b5cf6',
  },
  '&:hover': {
    color: '#a78bfa',
  },
}));

const ProjectsGrid = styled(motion.div)(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))',
  gap: '32px',
  '@media (max-width: 480px)': {
    gridTemplateColumns: '1fr',
  },
}));

const ProjectCard = styled(motion.div)(({ theme, gradient }) => ({
  background: 'rgba(26, 26, 46, 0.5)',
  borderRadius: '24px',
  overflow: 'hidden',
  border: `1px solid ${gradient}`,
  position: 'relative',
  cursor: 'pointer',
  transition: 'all 0.4s ease',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: `0 20px 40px ${gradient}33`,
    '& $ProjectImage': {
      transform: 'scale(1.05)',
    },
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '4px',
    background: gradient,
  },
}));

const ProjectImageWrapper = styled('div')(({ theme }) => ({
  width: '100%',
  height: '240px',
  overflow: 'hidden',
  backgroundColor: 'rgba(0, 0, 0, 0.3)',
}));

const ProjectImage = styled('img')(({ theme }) => ({
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  transition: 'transform 0.4s ease',
}));

const ProjectContent = styled('div')(({ theme }) => ({
  padding: '28px',
}));

const ProjectTitle = styled('h3')(({ theme }) => ({
  fontSize: '1.5rem',
  fontWeight: 700,
  color: '#ffffff',
  marginBottom: '12px',
}));

const ProjectDescription = styled('p')(({ theme }) => ({
  fontSize: '0.95rem',
  color: '#a1a1aa',
  lineHeight: 1.6,
  marginBottom: '24px',
}));

const ProjectActions = styled('div')(({ theme }) => ({
  display: 'flex',
  gap: '12px',
}));

const ActionButton = styled(Button)(({ theme, variant }) => ({
  fontSize: '14px',
  fontWeight: 600,
  textTransform: 'none',
  borderRadius: '10px',
  padding: '8px 20px',
  ...(variant === 'primary' ? {
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    color: '#8b5cf6',
    border: '1px solid rgba(139, 92, 246, 0.3)',
    '&:hover': {
      backgroundColor: 'rgba(139, 92, 246, 0.2)',
      borderColor: '#8b5cf6',
    },
  } : {
    backgroundColor: 'transparent',
    color: '#71717a',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    '&:hover': {
      backgroundColor: 'rgba(255, 255, 255, 0.05)',
      color: '#a1a1aa',
    },
  }),
}));

const CertificatesList = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
  gap: '24px',
}));

const CertificateCard = styled(motion.div)(({ theme }) => ({
  background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.05) 0%, rgba(6, 182, 212, 0.05) 100%)',
  border: '1px solid rgba(139, 92, 246, 0.2)',
  borderRadius: '20px',
  padding: '32px',
  display: 'flex',
  alignItems: 'center',
  gap: '20px',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-5px)',
    borderColor: '#8b5cf6',
    boxShadow: '0 15px 30px rgba(139, 92, 246, 0.2)',
  },
}));

const CertificateIcon = styled('div')(({ theme }) => ({
  width: '56px',
  height: '56px',
  borderRadius: '16px',
  background: 'linear-gradient(135deg, #8b5cf6 0%, #06b6d4 100%)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#ffffff',
  flexShrink: 0,
}));

const CertificateInfo = styled('div')(({ theme }) => ({
  flex: 1,
}));

const CertificateTitle = styled('h4')(({ theme }) => ({
  fontSize: '1.125rem',
  fontWeight: 600,
  color: '#ffffff',
  marginBottom: '6px',
}));

const CertificateDetails = styled('p')(({ theme }) => ({
  fontSize: '0.9rem',
  color: '#71717a',
}));

const TechStackGrid = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
  gap: '24px',
}));

const TechCard = styled(motion.div)(({ theme }) => ({
  background: 'rgba(26, 26, 46, 0.5)',
  border: '1px solid rgba(139, 92, 246, 0.2)',
  borderRadius: '16px',
  padding: '24px',
  textAlign: 'center',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-5px)',
    borderColor: '#8b5cf6',
    background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(6, 182, 212, 0.1) 100%)',
  },
}));

const TechName = styled('h4')(({ theme }) => ({
  fontSize: '1.25rem',
  fontWeight: 600,
  color: '#ffffff',
  marginBottom: '8px',
}));

const TechCategory = styled('p')(({ theme }) => ({
  fontSize: '0.9rem',
  color: '#8b5cf6',
}));

const SeeMoreButton = styled(Button)(({ theme }) => ({
  marginTop: '48px',
  background: 'transparent',
  color: '#8b5cf6',
  padding: '12px 32px',
  fontSize: '16px',
  fontWeight: 600,
  borderRadius: '12px',
  textTransform: 'none',
  border: '2px solid #8b5cf6',
  transition: 'all 0.3s ease',
  display: 'block',
  margin: '48px auto 0',
  '&:hover': {
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    borderColor: '#a78bfa',
    transform: 'translateY(-2px)',
  },
}));

const Portfolio = () => {
  const [activeTab, setActiveTab] = useState(0);
  const { projects, certificates, techStack } = useSelector((state) => state.portfolio);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const projectGradients = [
    'linear-gradient(135deg, #3b82f6 0%, #1e40af 100%)',
    'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
  ];

  return (
    <PortfolioSection id="Portfolio">
      <Container>
        <Header>
          <SectionTitle
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Portfolio Showcase
          </SectionTitle>
          <SectionDescription
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Explore my journey through projects, certifications, and technical expertise. Each section represents a milestone in my continuous learning path.
          </SectionDescription>
        </Header>

        <StyledTabs
          value={activeTab}
          onChange={(e, newValue) => setActiveTab(newValue)}
          centered
        >
          <StyledTab icon={<Code2 size={20} />} iconPosition="start" label="Projects" />
          <StyledTab icon={<Award size={20} />} iconPosition="start" label="Certificates" />
          <StyledTab icon={<Layers size={20} />} iconPosition="start" label="Tech Stack" />
        </StyledTabs>

        <AnimatePresence mode="wait">
          {activeTab === 0 && (
            <ProjectsGrid
              key="projects"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              {projects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  gradient={projectGradients[index % projectGradients.length]}
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                  whileHover={{ scale: 1.02 }}
                >
                  <ProjectImageWrapper>
                    <ProjectImage src={project.image} alt={project.title} />
                  </ProjectImageWrapper>
                  <ProjectContent>
                    <ProjectTitle>{project.title}</ProjectTitle>
                    <ProjectDescription>{project.description}</ProjectDescription>
                    <ProjectActions>
                      <ActionButton
                        variant="primary"
                        startIcon={<ExternalLink size={16} />}
                        href={project.liveDemo}
                      >
                        Live Demo
                      </ActionButton>
                      <ActionButton
                        startIcon={<ArrowRight size={16} />}
                        href={project.details}
                      >
                        Details
                      </ActionButton>
                    </ProjectActions>
                  </ProjectContent>
                </ProjectCard>
              ))}
            </ProjectsGrid>
          )}

          {activeTab === 1 && (
            <motion.div
              key="certificates"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <CertificatesList>
                {certificates.map((cert, index) => (
                  <CertificateCard
                    key={cert.id}
                    data-aos="fade-up"
                    data-aos-delay={index * 100}
                  >
                    <CertificateIcon>
                      <Award size={28} />
                    </CertificateIcon>
                    <CertificateInfo>
                      <CertificateTitle>{cert.title}</CertificateTitle>
                      <CertificateDetails>
                        {cert.issuer} • {cert.year}
                      </CertificateDetails>
                    </CertificateInfo>
                  </CertificateCard>
                ))}
              </CertificatesList>
            </motion.div>
          )}

          {activeTab === 2 && (
            <motion.div
              key="techstack"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <TechStackGrid>
                {techStack.map((tech, index) => (
                  <TechCard
                    key={tech.id}
                    data-aos="zoom-in"
                    data-aos-delay={index * 100}
                  >
                    <TechName>{tech.name}</TechName>
                    <TechCategory>{tech.category}</TechCategory>
                  </TechCard>
                ))}
              </TechStackGrid>
            </motion.div>
          )}
        </AnimatePresence>

        {activeTab === 0 && (
          <SeeMoreButton endIcon={<ArrowRight size={18} />}>
            See More
          </SeeMoreButton>
        )}
      </Container>
    </PortfolioSection>
  );
};

export default Portfolio;