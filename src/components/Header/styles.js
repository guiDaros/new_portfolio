import styled from 'styled-components';
import { colors, motion } from '../../styles/tokens';

export const Nav = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  padding: ${props => props.$scrolled ? '1.2rem 3rem' : '2rem 3rem'};
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 1000;
  background: ${props => props.$scrolled ? 'transparent' : 'transparent'};
  backdrop-filter: ${props => props.$scrolled ? 'blur(10px)' : 'none'};
  transition: all 0.4s ${motion.easingStd};
  border-bottom: ${props => props.$scrolled ? '1px solid rgba(142, 134, 111, 0.1)' : 'none'};

  @media (max-width: 768px) {
    padding: ${props => props.$scrolled ? '1rem 1.5rem' : '1.5rem'};
  }
`;

export const Logo = styled.button`
  width: 150px;
  height: auto;
  
  .v {
    color: ${colors.gold};
  }
  
  .rest {
    opacity: 0.9;
  }
  
  &:hover {
    opacity: 0.8;
  }
`;

export const NavLinks = styled.nav`
  display: flex;
  gap: 3rem;
  
  @media (max-width: 768px) {
    gap: 1.5rem;
  }
`;

export const NavLink = styled.button`
  position: relative;
  font-family: 'Inter', sans-serif;
  font-size: 0.9rem;
  font-weight: 500;
  color: ${props => props.$active ? colors.text : colors.muted};
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem 0;
  transition: color 0.3s ${motion.easingStd};
  letter-spacing: 0.5px;
  
  &:hover {
    color: ${colors.text};
  }
`;

export const LineIndicator = styled.div`
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 100%;
  height: 1px;
  background: ${colors.gold};
  animation: slideIn 0.3s ${motion.easingStd};
  
  @keyframes slideIn {
    from { transform: scaleX(0); }
    to { transform: scaleX(1); }
  }
`;