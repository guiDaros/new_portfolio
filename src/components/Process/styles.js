import styled from 'styled-components';
import { colors, motion } from '../../styles/tokens';

export const CurvedDivider = styled.div`
  position: relative;
  height: 150px;
  background: linear-gradient(
    180deg,
    #e8e1d2 0%,
    #dbd4c5 100%
  );
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 100px;
    background: #dbd4c5;
    border-radius: 50% 50% 0 0;
    transform: scaleX(1.2);
  }
`;

export const Container = styled.section`
  position: relative;
  padding: 8rem 3rem;
  background: #dbd4c5;
  overflow: hidden;
  
  @media (max-width: 768px) {
    padding: 5rem 1.5rem;
  }
`;

export const GoldenLine = styled.div`
  position: absolute;
  ${props => props.$position === 'right' && `
    top: 50%;
    right: 3rem;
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
  margin-bottom: 5rem;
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

export const StepsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4rem;
  max-width: 800px;
  margin: 0 auto;
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    left: 2rem;
    width: 1px;
    background: linear-gradient(
      to bottom,
      transparent,
      ${colors.gold} 20%,
      ${colors.gold} 80%,
      transparent
    );
    opacity: 0.3;
    
    @media (max-width: 768px) {
      left: 1.5rem;
    }
  }
`;

export const Step = styled.div`
  display: flex;
  gap: 3rem;
  position: relative;
  opacity: 0;
  transform: translateY(20px);
  
  @media (max-width: 768px) {
    gap: 2rem;
  }
`;

export const StepNumber = styled.div`
  font-family: 'Playfair Display', serif;
  font-size: 3rem;
  font-weight: 300;
  color: ${colors.gold};
  width: 4rem;
  text-align: right;
  opacity: 0.8;
  flex-shrink: 0;
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
    width: 3rem;
  }
`;

export const StepTitle = styled.h3`
  font-family: 'Playfair Display', serif;
  font-size: 1.5rem;
  font-weight: 500;
  color: ${colors.text};
  margin-bottom: 1rem;
`;

export const StepDescription = styled.p`
  font-family: 'Inter', sans-serif;
  font-size: 1.1rem;
  line-height: 1.6;
  color: ${colors.muted};
`;

