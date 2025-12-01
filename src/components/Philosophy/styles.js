import styled from 'styled-components';
import { colors, motion } from '../../styles/tokens';

export const CurvedDivider = styled.div`
  position: relative;
  height: 150px;
  background: linear-gradient(
    180deg,
    ${colors.bg} 0%,
    #e8e1d2 100%
  );
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 100px;
    background: #e8e1d2;
    border-radius: 50% 50% 0 0;
  }
`;

export const Container = styled.section`
  position: relative;
  padding: 8rem 3rem;
  background: #e8e1d2;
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
  `}
  
  @media (max-width: 768px) {
    display: none;
  }
`;

export const Content = styled.div`
  max-width: 800px;
  margin: 0 auto;
`;

// Adicionar estilos base para reveal
export const Title = styled.h2`
  font-family: 'Playfair Display', serif;
  font-size: clamp(2.2rem, 4vw, 3rem);
  font-weight: 400;
  color: ${colors.text};
  margin-bottom: 3rem;
  text-align: center;
  position: relative;
  opacity: 0;
  transform: translateY(30px);
  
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

export const Text = styled.p`
  font-family: 'Inter', sans-serif;
  font-size: 1.125rem;
  line-height: 1.7;
  color: ${colors.muted};
  margin-bottom: 2rem;
  opacity: 0;
  transform: translateY(20px);
  
  &:last-child {
    margin-bottom: 0;
  }
`;
export const Highlight = styled.span`
  color: ${colors.accent};
  font-weight: 500;
`;