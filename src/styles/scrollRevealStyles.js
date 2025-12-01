import { css } from 'styled-components';
import { motion } from './tokens';

export const scrollRevealBase = css`
  opacity: 0;
  transform: translateY(20px);
  will-change: opacity, transform;
`;

export const scrollRevealAnimation = css`
  transition: 
    opacity 0.8s ${motion.easingSlow},
    transform 0.8s ${motion.easingSlow};
`;