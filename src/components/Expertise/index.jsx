import React from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { 
  Container,
  CurvedDivider,
  Title,
  Content,
  Intro,
  Features,
  Feature,
  FeatureIcon,
  FeatureContent,
  FeatureTitle,
  FeatureDescription,
  CTA,
  CTAText,
  CTALink,
  GoldenLine
} from './styles';

export default function Expertise() {
  const titleRef = useScrollReveal();
  const introRef = useScrollReveal({ threshold: 0.2 });
  const featureRefs = [
    useScrollReveal({ threshold: 0.2 }),
    useScrollReveal({ threshold: 0.25 }),
    useScrollReveal({ threshold: 0.3 })
  ];
  const ctaRef = useScrollReveal({ threshold: 0.4 });

  const features = [
    {
      icon: '',
      title: 'Performance Otimizada',
      description: 'Sites rápidos que não perdem visitantes. Otimizamos cada detalé técnico para máxima velocidade e conversão.'
    },
    {
      icon: '',
      title: 'Copywriting Estratégico',
      description: 'Cada palavra é escolhida com propósito. Textos que convertem, comunicam sua essência e conectam com seu público.'
    },
    {
      icon: '',
      title: 'Design com Propósito',
      description: 'Não apenas beleza, mas design que guia, converte e impressiona. Experiência internacional aplicada ao seu projeto.'
    }
  ];

  return (
    <>
      <CurvedDivider />
      <Container id="expertise">
        <GoldenLine $position="left" />
        
        <Title ref={titleRef}>O que oferecemos além do design</Title>
        
        <Content>
          <Intro ref={introRef}>
            Um site premium vai além da estética. É a combinação perfeita de 
            <span className="highlight"> tecnologia, palavras e experiência</span> 
            trabalhando juntas para seus objetivos.
          </Intro>
          
          <Features>
            {features.map((feature, index) => (
              <Feature key={index} ref={featureRefs[index]}>
                <FeatureIcon>{feature.icon}</FeatureIcon>
                <FeatureContent>
                  <FeatureTitle>{feature.title}</FeatureTitle>
                  <FeatureDescription>{feature.description}</FeatureDescription>
                </FeatureContent>
              </Feature>
            ))}
          </Features>
          
          <CTA ref={ctaRef}>
            <CTAText>
              Quer ver como tudo isso se traduz em seu projeto?
            </CTAText>
            <CTALink href="#contact">
              Solicitar Demonstração
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </CTALink>
          </CTA>
        </Content>
      </Container>
    </>
  );
}