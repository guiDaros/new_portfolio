import React, { useEffect, useRef, useState } from 'react';
import { 
  Container,
  LuxuryCanvas,
  Content,
  BrandSignature,
  BrandName,
  BrandTagline,
  TitleContainer,
  MainTitle,
  TitleLine,
  Subtitle,
  OrnamentDivider,
  CTAs,
  PrimaryCTA,
  SecondaryCTA,
  MicroDetail,
  LuxeOverlay
} from './styles';
import logoImg from '../../assets/icons/Vassoller.svg'

export default function Hero() {
  const canvasRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Canvas com textura premium
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    // Textura sutil de vinheta
    const gradient = ctx.createRadialGradient(
      canvas.width / 2,
      canvas.height / 2,
      0,
      canvas.width / 2,
      canvas.height / 2,
      canvas.width * 0.8
    );
    
    gradient.addColorStop(0, 'rgba(245, 237, 225, 0.95)');
    gradient.addColorStop(0.5, 'rgba(240, 232, 220, 0.85)');
    gradient.addColorStop(1, 'rgba(235, 227, 215, 0.75)');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Pontos de brilho sutil
    for (let i = 0; i < 50; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const radius = Math.random() * 2 + 1;
      const alpha = Math.random() * 0.1 + 0.05;
      
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(212, 175, 55, ${alpha})`;
      ctx.fill();
    }

    setIsLoaded(true);
  }, []);

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToExpertise = () => {
    const element = document.getElementById('expertise');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <Container id="hero" $loaded={isLoaded}>
      <LuxuryCanvas ref={canvasRef} />
      <LuxeOverlay />
      
      {/* Micro detalhes */}
      <MicroDetail $position="top-left" />
      <MicroDetail $position="top-right" />
      <MicroDetail $position="bottom-left" />
      <MicroDetail $position="bottom-right" />
      
      <Content>
        <BrandSignature>
          <BrandName><img src={logoImg} alt="" /></BrandName>
          <BrandTagline>Digital Mastery, Tailored to Excellence</BrandTagline>
        </BrandSignature>

        <TitleContainer>
          <MainTitle>
            <TitleLine>Construímos o digital</TitleLine>
            <TitleLine className="emphasis">para quem busca o inigualável</TitleLine>
          </MainTitle>
          
          <OrnamentDivider>
            <div className="line" />
            <div className="dot" />
            <div className="line" />
          </OrnamentDivider>
          
          <Subtitle>
            Para marcas que não se contentam com o padrão. Criamos experiências 
            digitais que transcendem a tela, combinando precisão técnica com 
            sensibilidade artística.
          </Subtitle>
        </TitleContainer>

        <CTAs>
          <PrimaryCTA onClick={scrollToContact}>
            <span className="label">Consultar Disponibilidade</span>
            <span className="arrow">⟶</span>
            <div className="glow" />
          </PrimaryCTA>
          <SecondaryCTA onClick={scrollToExpertise}>
            Conhecer o Processo
          </SecondaryCTA>
        </CTAs>
      </Content>
    </Container>
  );
}