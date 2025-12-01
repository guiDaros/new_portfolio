import React from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { 
  Container, 
  CurvedDivider,
  Content,
  Title,
  Text,
  Highlight,
  GoldenLine
} from './styles';

export default function Philosophy() {
  const titleRef = useScrollReveal();
  const text1Ref = useScrollReveal({ threshold: 0.2 });
  const text2Ref = useScrollReveal({ threshold: 0.3 });

  return (
    <>
      <CurvedDivider />
      <Container id="philosophy">
        <GoldenLine $position="left" />
        
        <Content>
          <Title ref={titleRef}>Luxo é o que se percebe antes de tocar</Title>
          
          <Text ref={text1Ref}>
            Em um mundo digital saturado de templates genéricos, nós 
            <Highlight> elevamos a presença online </Highlight>
            ao patamar da experiência física. Cada pixel é considerado, 
            cada interação é coreografada, cada detalhe é intencional.
          </Text>
          
          <Text ref={text2Ref}>
            Não criamos apenas sites; criamos 
            <Highlight> extensões digitais </Highlight>
            da identidade da sua marca. Para clientes que entendem que 
            uma landing page não é apenas uma página, é a primeira 
            impressão, o primeiro aperto de mãos, a porta de entrada 
            para um mundo que você controla.
          </Text>
        </Content>
      </Container>
    </>
  );
}