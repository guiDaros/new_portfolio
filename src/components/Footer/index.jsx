import React from 'react';
import { Container, Copyright, SimpleLine } from './styles';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <Container>
      <SimpleLine />
      <Copyright>
        © {currentYear} Vassoller. Sites premium feitos à mão.
      </Copyright>
    </Container>
  );
}