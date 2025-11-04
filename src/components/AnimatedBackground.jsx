/* eslint-disable no-unused-vars */
import React, { useEffect, useRef } from 'react';
import { styled } from '@mui/material/styles';

const BackgroundWrapper = styled('div')(({ theme }) => ({
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  zIndex: -20,
  overflow: 'hidden',
}));

const GradientBlobs = styled('div')(({ theme }) => ({
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  overflow: 'hidden',
  zIndex: -10,
  pointerEvents: 'none',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  filter: 'blur(100px)',
  opacity: 0.5,
}));

const Blob = styled('div')(({ theme, color, size, delay }) => ({
  width: `${size}px`,
  height: `${size - 100}px`,
  borderRadius: '50%',
  backgroundColor: color,
  position: 'absolute',
  animation: `float-${delay} 20s ease-in-out infinite`,
  '@keyframes float-0': {
    '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
    '25%': { transform: 'translate(50px, -50px) scale(1.05)' },
    '50%': { transform: 'translate(-30px, 30px) scale(0.95)' },
    '75%': { transform: 'translate(30px, 50px) scale(1.02)' },
  },
  '@keyframes float-1': {
    '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
    '25%': { transform: 'translate(-40px, 40px) scale(1.03)' },
    '50%': { transform: 'translate(50px, -20px) scale(0.98)' },
    '75%': { transform: 'translate(-50px, -30px) scale(1.04)' },
  },
  '@keyframes float-2': {
    '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
    '25%': { transform: 'translate(40px, 50px) scale(1.06)' },
    '50%': { transform: 'translate(-50px, -40px) scale(0.96)' },
    '75%': { transform: 'translate(20px, -50px) scale(1.01)' },
  },
  '@keyframes float-3': {
    '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
    '25%': { transform: 'translate(-30px, -40px) scale(1.08)' },
    '50%': { transform: 'translate(40px, 30px) scale(0.94)' },
    '75%': { transform: 'translate(-20px, 40px) scale(1.03)' },
  },
  '@keyframes float-4': {
    '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
    '25%': { transform: 'translate(50px, 40px) scale(1.1)' },
    '50%': { transform: 'translate(-40px, -50px) scale(0.92)' },
    '75%': { transform: 'translate(30px, -40px) scale(1.05)' },
  },
  '@keyframes float-5': {
    '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
    '25%': { transform: 'translate(-50px, 30px) scale(1.06)' },
    '50%': { transform: 'translate(30px, -30px) scale(0.97)' },
    '75%': { transform: 'translate(-30px, 50px) scale(1.02)' },
  },
}));

const ColorBlob = styled('div')(({ theme }) => ({
  position: 'absolute',
  width: '384px',
  height: '384px',
  borderRadius: '50%',
  mixBlendMode: 'multiply',
  filter: 'blur(128px)',
  opacity: 0.2,
  '@media (max-width: 768px)': {
    width: '288px',
    height: '288px',
  },
}));

const TopLeftBlob = styled(ColorBlob)(({ theme }) => ({
  top: 0,
  left: '-16px',
  backgroundColor: '#a855f7',
  animation: 'moveUpDown 8s ease-in-out infinite',
  '@keyframes moveUpDown': {
    '0%, 100%': { transform: 'translateY(0)' },
    '50%': { transform: 'translateY(50px)' },
  },
}));

const TopRightBlob = styled(ColorBlob)(({ theme }) => ({
  top: 0,
  right: '-16px',
  backgroundColor: '#06b6d4',
  animation: 'moveDiagonal 10s ease-in-out infinite',
  display: 'none',
  '@media (min-width: 640px)': {
    display: 'block',
  },
  '@keyframes moveDiagonal': {
    '0%, 100%': { transform: 'translateY(0)' },
    '50%': { transform: 'translateY(42px)' },
  },
}));

const BottomLeftBlob = styled(ColorBlob)(({ theme }) => ({
  bottom: '-32px',
  left: '-40%',
  backgroundColor: '#3b82f6',
  animation: 'moveBottomLeft 9s ease-in-out infinite',
  '@media (min-width: 768px)': {
    left: '80px',
  },
  '@keyframes moveBottomLeft': {
    '0%, 100%': { transform: 'translateY(0)' },
    '50%': { transform: 'translateY(45px)' },
  },
}));

const BottomRightBlob = styled(ColorBlob)(({ theme }) => ({
  bottom: '-40px',
  right: '80px',
  backgroundColor: '#3b82f6',
  opacity: 0.1,
  display: 'none',
  animation: 'moveBottomRight 7s ease-in-out infinite',
  '@media (min-width: 640px)': {
    display: 'block',
  },
  '@keyframes moveBottomRight': {
    '0%, 100%': { transform: 'translateY(0)' },
    '50%': { transform: 'translateY(7px)' },
  },
}));

const GridBackground = styled('div')(({ theme }) => ({
  position: 'absolute',
  inset: 0,
  backgroundImage: 'linear-gradient(to right, #4f4f4f10 1px, transparent 1px), linear-gradient(to bottom, #4f4f4f10 1px, transparent 1px)',
  backgroundSize: '24px 24px',
}));

const AnimatedBackground = () => {
  const blobs = [
    { color: '#eab308', size: 350, delay: 0 },
    { color: '#f97316', size: 360, delay: 1 },
    { color: '#22c55e', size: 370, delay: 2 },
    { color: '#a855f7', size: 380, delay: 3 },
    { color: '#3b82f6', size: 390, delay: 4 },
    { color: '#ec4899', size: 400, delay: 5 },
  ];

  return (
    <>
      <GradientBlobs>
        {blobs.map((blob, index) => (
          <Blob
            key={index}
            color={blob.color}
            size={blob.size}
            delay={blob.delay}
          />
        ))}
      </GradientBlobs>
      <BackgroundWrapper>
        <TopLeftBlob />
        <TopRightBlob />
        <BottomLeftBlob />
        <BottomRightBlob />
        <GridBackground />
      </BackgroundWrapper>
    </>
  );
};

export default AnimatedBackground;