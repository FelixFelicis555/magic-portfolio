/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { styled } from '@mui/material/styles';
import { Button, TextField } from '@mui/material';
import { motion } from 'framer-motion';
import AOS from 'aos';
import { Send, Linkedin, Instagram, Github } from 'lucide-react';
import { toast } from 'sonner';

const ContactSection = styled('section')(({ theme }) => ({
  minHeight: '100vh',
  padding: '120px 80px',
  background: 'transparent',
  position: 'relative',
  '@media (max-width: 968px)': {
    padding: '80px 40px',
  },
}));

const Container = styled('div')(({ theme }) => ({
  maxWidth: '1200px',
  margin: '0 auto',
}));

const SectionTitle = styled(motion.h2)(({ theme }) => ({
  fontSize: '3.5rem',
  fontWeight: 700,
  textAlign: 'center',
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
  textAlign: 'center',
  marginBottom: '60px',
}));

const ContentGrid = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '60px',
  alignItems: 'start',
  '@media (max-width: 968px)': {
    gridTemplateColumns: '1fr',
    gap: '40px',
  },
}));

const FormSection = styled(motion.div)(({ theme }) => ({
  background: 'linear-gradient(135deg, rgba(26, 26, 46, 0.5) 0%, rgba(139, 92, 246, 0.05) 100%)',
  border: '1px solid rgba(139, 92, 246, 0.2)',
  borderRadius: '24px',
  padding: '40px',
  backdropFilter: 'blur(10px)',
}));

const FormTitle = styled('h3')(({ theme }) => ({
  fontSize: '1.75rem',
  fontWeight: 700,
  color: '#ffffff',
  marginBottom: '32px',
}));

const Form = styled('form')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: '12px',
    color: '#ffffff',
    '& fieldset': {
      borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    '&:hover fieldset': {
      borderColor: 'rgba(139, 92, 246, 0.3)',
    },
    '&.Mui-focused fieldset': {
      borderColor: '#8b5cf6',
    },
  },
  '& .MuiInputLabel-root': {
    color: '#71717a',
    '&.Mui-focused': {
      color: '#8b5cf6',
    },
  },
  '& .MuiOutlinedInput-input': {
    padding: '16px',
  },
}));

const SubmitButton = styled(Button)(({ theme }) => ({
  background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
  color: '#ffffff',
  padding: '14px 32px',
  fontSize: '16px',
  fontWeight: 600,
  borderRadius: '12px',
  textTransform: 'none',
  boxShadow: '0 4px 20px rgba(139, 92, 246, 0.3)',
  transition: 'all 0.3s ease',
  marginTop: '8px',
  '&:hover': {
    background: 'linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)',
    transform: 'translateY(-2px)',
    boxShadow: '0 6px 25px rgba(139, 92, 246, 0.4)',
  },
}));

const SocialSection = styled(motion.div)(({ theme }) => ({
  '@media (max-width: 968px)': {
    textAlign: 'center',
  },
}));

const SocialTitle = styled('h3')(({ theme }) => ({
  fontSize: '1.5rem',
  fontWeight: 700,
  color: '#ffffff',
  marginBottom: '24px',
  paddingLeft: '20px',
  borderLeft: '4px solid #8b5cf6',
  '@media (max-width: 968px)': {
    paddingLeft: '0',
    borderLeft: 'none',
  },
}));

const SocialLinks = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
  marginTop: '40px',
}));

const SocialLink = styled('a')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: '20px',
  padding: '20px 24px',
  background: 'rgba(26, 26, 46, 0.5)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  borderRadius: '16px',
  color: '#ffffff',
  textDecoration: 'none',
  transition: 'all 0.3s ease',
  cursor: 'pointer',
  '&:hover': {
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    borderColor: '#8b5cf6',
    transform: 'translateX(8px)',
  },
}));

const SocialIconWrapper = styled('div')(({ theme, color }) => ({
  width: '48px',
  height: '48px',
  borderRadius: '12px',
  background: color,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#ffffff',
}));

const SocialInfo = styled('div')(({ theme }) => ({
  flex: 1,
}));

const SocialName = styled('h4')(({ theme }) => ({
  fontSize: '1.125rem',
  fontWeight: 600,
  color: '#ffffff',
  marginBottom: '4px',
}));

const SocialHandle = styled('p')(({ theme }) => ({
  fontSize: '0.9rem',
  color: '#71717a',
}));

const Contact = () => {
  const [formData, setFormData] = useState({
    email: '',
    message: '',
  });

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock form submission
    toast.success('Message sent successfully!');
    setFormData({ email: '', message: '' });
  };

  return (
    <ContactSection id="Contact">
      <Container>
        <SectionTitle
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Contact Me
        </SectionTitle>
        <SectionDescription
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Got a question? Send me a message, and I'll get back to you soon.
        </SectionDescription>

        <ContentGrid>
          <FormSection
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            data-aos="fade-right"
          >
            <FormTitle>Get in Touch</FormTitle>
            <Form onSubmit={handleSubmit}>
              <StyledTextField
                label="Your Email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                fullWidth
                variant="outlined"
              />
              <StyledTextField
                label="Your Message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                fullWidth
                multiline
                rows={6}
                variant="outlined"
              />
              <SubmitButton
                type="submit"
                startIcon={<Send size={18} />}
                fullWidth
              >
                Send Message
              </SubmitButton>
            </Form>
          </FormSection>

          <SocialSection
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            data-aos="fade-left"
          >
            <SocialTitle>Connect With Me</SocialTitle>
            <SocialLinks>
              <SocialLink
                href="https://www.linkedin.com/in/pavanesh-g/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <SocialIconWrapper color="linear-gradient(135deg, #0077B5 0%, #005582 100%)">
                  <Linkedin size={24} />
                </SocialIconWrapper>
                <SocialInfo>
                  <SocialName>Let's Connect</SocialName>
                  <SocialHandle>on LinkedIn</SocialHandle>
                </SocialInfo>
              </SocialLink>

              <SocialLink
                href="https://www.instagram.com/felix_felicis555/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <SocialIconWrapper color="linear-gradient(135deg, #E4405F 0%, #C13584 100%)">
                  <Instagram size={24} />
                </SocialIconWrapper>
                <SocialInfo>
                  <SocialName>Instagram</SocialName>
                  <SocialHandle>@Pavanesh</SocialHandle>
                </SocialInfo>
              </SocialLink>

              <SocialLink
                href="https://github.com/FelixFelicis555"
                target="_blank"
                rel="noopener noreferrer"
              >
                <SocialIconWrapper color="linear-gradient(135deg, #333 0%, #000 100%)">
                  <Github size={24} />
                </SocialIconWrapper>
                <SocialInfo>
                  <SocialName>Github</SocialName>
                  <SocialHandle>@Pavanesh</SocialHandle>
                </SocialInfo>
              </SocialLink>
            </SocialLinks>
          </SocialSection>
        </ContentGrid>
      </Container>
    </ContactSection>
  );
};

export default Contact;