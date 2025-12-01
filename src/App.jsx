import React, { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Philosophy from './components/Philosophy';
import Process from './components/Process';
import Expertise from './components/Expertise';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    // Inicializar scroll reveal para todos os elementos com data-reveal
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Adicionar classe para animar
          entry.target.classList.add('revealed');
          
          // Se tiver delay específico
          const delay = entry.target.dataset.delay || '0';
          setTimeout(() => {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            entry.target.style.transition = 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
          }, parseInt(delay));
          
          // Parar de observar se for trigger once
          if (entry.target.dataset.once !== 'false') {
            observer.unobserve(entry.target);
          }
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px' // Trigger um pouco antes do elemento entrar
    });

    // Observar elementos com atributo data-reveal
    setTimeout(() => {
      document.querySelectorAll('[data-reveal]').forEach((el) => {
        // Configurar estado inicial
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.willChange = 'opacity, transform';
        
        // Observar elemento
        observer.observe(el);
      });
    }, 100); // Pequeno delay para garantir que o DOM está pronto

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Philosophy />
        <Process />
        <Expertise />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;