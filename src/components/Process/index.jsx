import React from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { 
  Container,
  CurvedDivider,
  Title,
  StepsContainer,
  Step,
  StepNumber,
  StepTitle,
  StepDescription,
  GoldenLine
} from './styles';

export default function Process() {
  const titleRef = useScrollReveal();
  const stepRefs = [
    useScrollReveal({ threshold: 0.1 }),
    useScrollReveal({ threshold: 0.2 }),
    useScrollReveal({ threshold: 0.3 }),
    useScrollReveal({ threshold: 0.4 })
  ];

  const steps = [
    {
      number: '01',
      title: 'Compreensão',
      description: 'Conversa profunda sobre sua marca, audiência e objetivos. Entendemos não apenas o que você faz, mas por que faz e para quem.'
    },
    {
      number: '02',
      title: 'Concepção',
      description: 'Desenvolvimento do conceito visual e de experiência. Cada decisão de design serve a um propósito específico na jornada do usuário.'
    },
    {
      number: '03',
      title: 'Construção',
      description: 'Implementação manual com código limpo e performático. Cada interação é polida, cada animação tem intenção, cada detalhe é considerado.'
    },
    {
      number: '04',
      title: 'Entrega',
      description: 'Não apenas entregamos um site, mas asseguramos que tudo funcione perfeitamente. Suporte e ajustes finais para lançamento impecável.'
    }
  ];

  return (
    <>
      <CurvedDivider />
      <Container id="process">
        <GoldenLine $position="right" />
        
        <Title ref={titleRef}>Como criamos experiências memoráveis</Title>
        
        <StepsContainer>
          {steps.map((step, index) => (
            <Step key={step.number} ref={stepRefs[index]}>
              <StepNumber>{step.number}</StepNumber>
              <div>
                <StepTitle>{step.title}</StepTitle>
                <StepDescription>{step.description}</StepDescription>
              </div>
            </Step>
          ))}
        </StepsContainer>
      </Container>
    </>
  );
}