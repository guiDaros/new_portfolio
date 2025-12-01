import styled from 'styled-components';
import { colors, motion } from '../../styles/tokens';

export const Container = styled.section`
  position: relative;
  padding: 8rem 3rem;
  background: ${colors.bg};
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
  margin-bottom: 4rem;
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

export const Form = styled.form`
  max-width: 600px;
  margin: 0 auto 6rem;
`;

export const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`;

export const Input = styled.input`
  width: 100%;
  padding: 1.2rem;
  background: transparent;
  border: 1px solid rgba(142, 134, 111, 0.3);
  font-family: 'Inter', sans-serif;
  font-size: 1rem;
  color: ${colors.text};
  transition: all 0.3s ${motion.easingStd};
  
  &:focus {
    outline: none;
    border-color: ${colors.accent};
  }
  
  &::placeholder {
    color: ${colors.muted};
    opacity: 0.7;
  }
`;

export const Textarea = styled.textarea`
  width: 100%;
  padding: 1.2rem;
  background: transparent;
  border: 1px solid rgba(142, 134, 111, 0.3);
  font-family: 'Inter', sans-serif;
  font-size: 1rem;
  color: ${colors.text};
  resize: vertical;
  transition: all 0.3s ${motion.easingStd};
  
  &:focus {
    outline: none;
    border-color: ${colors.accent};
  }
  
  &::placeholder {
    color: ${colors.muted};
    opacity: 0.7;
  }
`;

export const SubmitButton = styled.button`
  width: 100%;
  padding: 1.2rem;
  background: ${colors.accent};
  color: white;
  border: none;
  font-family: 'Inter', sans-serif;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ${motion.easingStd};
  
  &:hover {
    background: #0A4D32;
    transform: translateY(-2px);
  }
`;

export const ContactInfo = styled.div`
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
`;

export const InfoItem = styled.div`
  margin-bottom: 2rem;
  
  strong {
    display: block;
    font-family: 'Playfair Display', serif;
    font-size: 1.2rem;
    color: ${colors.text};
    margin-bottom: 0.5rem;
  }
  
  span {
    font-family: 'Inter', sans-serif;
    font-size: 1rem;
    color: ${colors.muted};
    line-height: 1.6;
  }
`;

export const SocialLinks = styled.div`
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin-top: 3rem;
  padding-top: 3rem;
  border-top: 1px solid rgba(142, 134, 111, 0.1);
`;

export const SocialLink = styled.a`
  font-family: 'Inter', sans-serif;
  font-size: 0.9rem;
  color: ${colors.muted};
  text-decoration: none;
  position: relative;
  padding: 0.5rem 0;
  
  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0;
    height: 1px;
    background: ${colors.accent};
    transition: width 0.3s ${motion.easingStd};
  }
  
  &:hover {
    color: ${colors.accent};
    
    &::after {
      width: 100%;
    }
  }
`;