import styled, { keyframes } from 'styled-components';
import { colors, motion } from '../../styles/tokens';

// Animações premium
const breathe = keyframes`
  0%, 100% { opacity: 0.3; }
  50% { opacity: 0.6; }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
`;

const slideIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(40px);
    filter: blur(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
    filter: blur(0);
  }
`;

const glow = keyframes`
  0%, 100% { box-shadow: 0 0 40px rgba(212, 175, 55, 0.1); }
  50% { box-shadow: 0 0 60px rgba(212, 175, 55, 0.2); }
`;

// Container com ESPAÇO premium
export const Container = styled.section`
  position: relative;
  min-height: 110vh; /* MAIS ESPAÇO VERTICAL */
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 6rem 3rem; /* MAIS PADDING */
  background: ${colors.bg};
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: 
      radial-gradient(
        circle at 20% 30%,
        rgba(212, 175, 55, 0.03) 0%,
        transparent 40%
      ),
      radial-gradient(
        circle at 80% 70%,
        rgba(10, 61, 42, 0.02) 0%,
        transparent 40%
      );
    pointer-events: none;
  }
`;

// Canvas para texturas
export const LuxuryCanvas = styled.canvas`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  opacity: ${props => props.$loaded ? 1 : 0};
  transition: opacity 1.5s ${motion.easingSlow};
`;

// Overlay de luxo
export const LuxeOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: 
    linear-gradient(
      180deg,
      rgba(245, 237, 225, 0.8) 0%,
      rgba(245, 237, 225, 0.4) 50%,
      rgba(245, 237, 225, 0.8) 100%
    ),
    url("data:image/svg+xml,%3Csvg width='200' height='200' viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%230A3D2A' fill-opacity='0.02'%3E%3Ccircle cx='100' cy='100' r='1'/%3E%3Ccircle cx='100' cy='100' r='3'/%3E%3Ccircle cx='100' cy='100' r='5'/%3E%3C/g%3E%3C/svg%3E");
  mix-blend-mode: multiply;
  z-index: 1;
  pointer-events: none;
`;

// Micro detalhes nos cantos
export const MicroDetail = styled.div`
  position: absolute;
  width: 80px;
  height: 80px;
  z-index: 2;
  
  ${props => props.$position === 'top-left' && `
    top: 4rem;
    left: 4rem;
    &::before, &::after {
      content: '';
      position: absolute;
      background: ${colors.gold};
      opacity: 0.2;
    }
    &::before {
      top: 0;
      left: 0;
      width: 40px;
      height: 1px;
    }
    &::after {
      top: 0;
      left: 0;
      width: 1px;
      height: 40px;
    }
  `}
  
  ${props => props.$position === 'top-right' && `
    top: 4rem;
    right: 4rem;
    &::before, &::after {
      content: '';
      position: absolute;
      background: ${colors.gold};
      opacity: 0.2;
    }
    &::before {
      top: 0;
      right: 0;
      width: 40px;
      height: 1px;
    }
    &::after {
      top: 0;
      right: 0;
      width: 1px;
      height: 40px;
    }
  `}
  
  ${props => props.$position === 'bottom-left' && `
    bottom: 4rem;
    left: 4rem;
    &::before, &::after {
      content: '';
      position: absolute;
      background: ${colors.gold};
      opacity: 0.2;
    }
    &::before {
      bottom: 0;
      left: 0;
      width: 40px;
      height: 1px;
    }
    &::after {
      bottom: 0;
      left: 0;
      width: 1px;
      height: 40px;
    }
  `}
  
  ${props => props.$position === 'bottom-right' && `
    bottom: 4rem;
    right: 4rem;
    &::before, &::after {
      content: '';
      position: absolute;
      background: ${colors.gold};
      opacity: 0.2;
    }
    &::before {
      bottom: 0;
      right: 0;
      width: 40px;
      height: 1px;
    }
    &::after {
      bottom: 0;
      right: 0;
      width: 1px;
      height: 40px;
    }
  `}
  
  @media (max-width: 768px) {
    display: none;
  }
`;

// Conteúdo principal
export const Content = styled.div`
  position: relative;
  z-index: 3;
  max-width: 900px;
  text-align: center;
  padding: 4rem 0;
`;

// Assinatura da marca
export const BrandSignature = styled.div`
  margin-bottom: 6rem; /* MAIS ESPAÇO */
  opacity: 0;
  animation: ${slideIn} 1.2s ${motion.easingSlow} 0.3s forwards;
`;

export const BrandName = styled.div`

  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;

  img{
    width: 400px;
    height: auto;
  }

  &::after {
    content: '';
    display: block;
    width: 48px;
    height: 1px;
    background: ${colors.gold};
    margin: 0.75rem auto;
    opacity: 0.6;
  }
`;

export const BrandTagline = styled.div`
  font-family: 'Inter', sans-serif;
  font-size: 0.75rem;
  font-weight: 300;
  color: ${colors.muted};
  letter-spacing: 3px;
  text-transform: uppercase;
`;

// Container do título
export const TitleContainer = styled.div`
  position: relative;
  margin-bottom: 5rem; /* MAIS ESPAÇO */
`;

// Título principal com TIPOGRAFIA PREMIUM
export const MainTitle = styled.h1`
  font-family: 'Cormorant Garamond', serif; /* TIPOGRAFIA DE LUXO */
  font-weight: 300; /* WEIGHT MAIS FINO */
  font-size: clamp(3.5rem, 7vw, 5rem); /* MAIOR E MAIS IMPACTANTE */
  line-height: 1.05; /* LINE HEIGHT MAIS COMPACTO */
  color: ${colors.text};
  margin-bottom: 3rem;
  opacity: 0;
  animation: ${slideIn} 1.2s ${motion.easingSlow} 0.6s forwards;
  
  /* REMOVIDO O GLOW GIGANTE (o quadrado/V gigante) */
`;

export const TitleLine = styled.div`
  display: block;
  margin-bottom: 0.75rem;
  color: #013d24ff;
  
  &.emphasis {
    color: ${colors.gold};
    font-weight: 400;
    position: relative;
    
    &::after {
      content: '';
      position: absolute;
      bottom: -12px;
      left: 50%;
      transform: translateX(-50%);
      width: 120px;
      height: 1px;
      background: linear-gradient(90deg, transparent, ${colors.gold}, transparent);
      opacity: 0.4;
    }
  }
`;

// Divisor ornamental
export const OrnamentDivider = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.5rem;
  margin: 3rem auto 4rem;
  opacity: 0;
  animation: ${slideIn} 1.2s ${motion.easingSlow} 0.9s forwards;
  
  .line {
    width: 100px;
    height: 1px;
    background: linear-gradient(90deg, transparent, ${colors.gold}, transparent);
  }
  
  .dot {
    width: 4px;
    height: 4px;
    background: ${colors.gold};
    border-radius: 50%;
    animation: ${breathe} 3s ease-in-out infinite;
  }
`;

// Subtítulo refinado
export const Subtitle = styled.p`
  font-family: 'Inter', sans-serif;
  font-size: clamp(1.2rem, 2vw, 1.4rem);
  line-height: 1.7; /* MAIOR LINE HEIGHT PARA LEGIBILIDADE */
  color: ${colors.muted};
  max-width: 700px;
  margin: 0 auto;
  font-weight: 300; /* WEIGHT MAIS FINO */
  letter-spacing: 0.3px;
  opacity: 0;
  animation: ${slideIn} 1.2s ${motion.easingSlow} 1.2s forwards;
`;

// CTAs refinados
export const CTAs = styled.div`
  display: flex;
  gap: 2rem;
  justify-content: center;
  opacity: 0;
  animation: ${slideIn} 1.2s ${motion.easingSlow} 1.5s forwards;
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
    gap: 1.5rem;
  }
`;

export const PrimaryCTA = styled.button`
  position: relative;
  padding: 1.4rem 3rem; /* MAIS PADDING */
  background: ${colors.accent};
  color: white;
  border: none;
  font-family: 'Inter', sans-serif;
  font-size: 1rem;
  font-weight: 400; /* WEIGHT MAIS SUAVE */
  letter-spacing: 1px;
  cursor: pointer;
  transition: all 0.5s ${motion.easingStd};
  overflow: hidden;
  min-width: 220px; /* MAIS LARGO */
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  
  .label {
    position: relative;
    z-index: 2;
    transition: transform 0.4s ${motion.easingStd};
  }
  
  .arrow {
    position: relative;
    z-index: 2;
    opacity: 0;
    transform: translateX(-12px);
    transition: all 0.4s ${motion.easingStd};
    font-size: 1.2rem;
  }
  
  .glow {
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(255, 255, 255, 0.15),
      transparent
    );
    transition: left 0.8s ${motion.easingStd};
  }
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 
      0 20px 50px rgba(10, 61, 42, 0.3),
      0 0 0 1px rgba(212, 175, 55, 0.2);
    
    .label {
      transform: translateX(-8px);
    }
    
    .arrow {
      opacity: 1;
      transform: translateX(0);
    }
    
    .glow {
      left: 100%;
    }
  }
  
  &:active {
    transform: translateY(-1px);
  }
`;

export const SecondaryCTA = styled.button`
  padding: 1.4rem 2.5rem;
  background: transparent;
  color: ${colors.text};
  border: 1px solid rgba(142, 134, 111, 0.25); /* BORDA MAIS SUAVE */
  font-family: 'Inter', sans-serif;
  font-size: 1rem;
  font-weight: 400;
  letter-spacing: 1px;
  cursor: pointer;
  transition: all 0.4s ${motion.easingStd};
  min-width: 200px;
  
  &:hover {
    border-color: ${colors.gold};
    color: ${colors.gold};
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(212, 175, 55, 0.1);
  }
`;
