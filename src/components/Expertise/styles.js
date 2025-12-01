import styled, { keyframes } from 'styled-components';
import { colors, motion } from '../../styles/tokens';

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const CurvedDivider = styled.div`
  position: relative;
  height: 150px;
  background: linear-gradient(
    180deg,
    #dbd4c5 0%,
    #e3dccc 100%
  );
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 100px;
    background: #e3dccc;
    border-radius: 50% 50% 0 0;
    transform: scaleX(1.2);
  }
`;

export const Container = styled.section`
  position: relative;
  padding: 8rem 3rem;
  background: #e3dccc;
  overflow: hidden;
  
  @media (max-width: 768px) {
    padding: 5rem 1.5rem;
  }
`;

export const GoldenLine = styled.div`
  position: absolute;
  ${props => props.$position === 'left' && `
    top: 50%;
    left: 3rem;
    width: 1px;
    height: 200px;
    background: linear-gradient(to bottom, transparent, ${colors.gold}, transparent);
    transform: translateY(-50%);
    opacity: 0.6;
  `}
  
  @media (max-width: 768px) {
    display: none;
  }
`;

export const Title = styled.h2`
  font-family: 'Playfair Display', serif;
  font-size: clamp(2.2rem, 4vw, 3rem);
  font-weight: 400;
  color: ${colors.text};
  margin-bottom: 3rem;
  text-align: center;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -1rem;
    left: 50%;
    transform: translateX(-50%);
    width: 60px;
    height: 1px;
    background: ${colors.gold};
  }
`;

export const Content = styled.div`
  max-width: 1000px;
  margin: 0 auto;
`;

export const Intro = styled.p`
  font-family: 'Inter', sans-serif;
  font-size: 1.25rem;
  line-height: 1.7;
  color: ${colors.muted};
  text-align: center;
  margin-bottom: 4rem;
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;
  
  .highlight {
    color: ${colors.accent};
    font-weight: 500;
  }
`;

export const Features = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 3rem;
  margin-bottom: 4rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }
`;



export const FeatureIcon = styled.div`
  font-size: 2.5rem;
  margin-bottom: 1.5rem;
  opacity: 0.8;
`;

export const FeatureContent = styled.div``;

export const FeatureTitle = styled.h3`
  font-family: 'Playfair Display', serif;
  font-size: 1.5rem;
  font-weight: 500;
  color: ${colors.text};
  margin-bottom: 1rem;
`;

export const FeatureDescription = styled.p`
  font-family: 'Inter', sans-serif;
  font-size: 1.1rem;
  line-height: 1.6;
  color: ${colors.muted};
`;

export const Feature = styled.div`
  opacity: 0;
  transform: translateY(20px);
`;

export const CTA = styled.div`
  text-align: center;
  padding-top: 4rem;
  border-top: 1px solid rgba(142, 134, 111, 0.2);
  opacity: 0;
  transform: translateY(20px);
`;

export const CTAText = styled.p`
  font-family: 'Inter', sans-serif;
  font-size: 1.2rem;
  color: ${colors.text};
  margin-bottom: 2rem;
  font-weight: 500;
`;

export const CTALink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1.1rem 2.5rem;
  background: ${colors.accent};
  color: white;
  text-decoration: none;
  font-family: 'Inter', sans-serif;
  font-size: 1rem;
  font-weight: 500;
  transition: all 0.3s ${motion.easingStd};
  
  svg {
    transition: transform 0.3s ${motion.easingStd};
  }
  
  &:hover {
    background: #0A4D32;
    
    svg {
      transform: translateX(4px);
    }
  }
`;