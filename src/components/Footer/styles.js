import styled from 'styled-components';
import { colors } from '../../styles/tokens';

export const Container = styled.footer`
  padding: 3rem 2rem 2rem;
  background: ${colors.bg};
  text-align: center;
`;

export const SimpleLine = styled.div`
  width: 100px;
  height: 1px;
  background: ${colors.gold};
  margin: 0 auto 2rem;
  opacity: 0.3;
`;

export const Copyright = styled.p`
  font-family: 'Inter', sans-serif;
  font-size: 0.9rem;
  color: ${colors.muted};
  opacity: 0.6;
`;