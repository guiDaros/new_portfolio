import { createGlobalStyle } from "styled-components";
import { colors } from "./tokens";

export const GlobalStyles = createGlobalStyle`
  /* Import das fontes - APENAS UMA VEZ */
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400&family=Inter:wght@100;200;300;400;500;600&display=swap');

  /* Reset básico */
  *,
  *::before,
  *::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  /* Smooth scroll */
  html {
    scroll-behavior: smooth;
    font-size: 16px;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-rendering: optimizeLegibility;
  }

  /* Base do body */
  body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
    background: ${colors.bg};
    color: ${colors.text};
    line-height: 1.6;
    overflow-x: hidden;
    font-weight: 300;
    min-height: 100vh;
  }

  /* Tipografia para títulos */
  h1, h2, h3, h4, h5, h6 {
    font-family: 'Cormorant Garamond', serif;
    font-weight: 300;
    line-height: 1.05;
    letter-spacing: -0.02em;
  }

  /* Elementos de formulário */
  button, input, textarea, select {
    font: inherit;
    color: inherit;
  }

  button {
    border: none;
    background: none;
    cursor: pointer;
    font-family: inherit;
  }

  a {
    color: inherit;
    text-decoration: none;
    transition: color 0.2s ease;
  }

  img, svg {
    max-width: 100%;
    height: auto;
    display: block;
  }

  /* Utilitários */
  .will-reveal {
    will-change: opacity, transform;
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  /* Focus styles para acessibilidade */
  :focus-visible {
    outline: 2px solid ${colors.accent};
    outline-offset: 3px;
    border-radius: 2px;
  }

  /* Selection customizado */
  ::selection {
    background-color: ${colors.accent};
    color: white;
    text-shadow: none;
  }

  /* Scrollbar customizada */
  ::-webkit-scrollbar {
    width: 10px;
  }

  ::-webkit-scrollbar-track {
    background: ${colors.bg};
  }

  ::-webkit-scrollbar-thumb {
    background: ${colors.muted};
    border-radius: 5px;
    border: 2px solid ${colors.bg};

    &:hover {
      background: ${colors.accent};
    }
  }

  /* Reduced motion para acessibilidade */
  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }

  /* Performance optimizations */
  .will-change-transform {
    will-change: transform;
  }

  .will-change-opacity {
    will-change: opacity;
  }

  /* Text balancing para melhor legibilidade */
  .text-balance {
    text-wrap: balance;
  }

  /* Suporte a containers */
  .container {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1.5rem;

    @media (max-width: 768px) {
      padding: 0 1rem;
    }
  }
`;