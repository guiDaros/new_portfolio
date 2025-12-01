import React, { useState } from "react";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import {
  Container,
  Title,
  Form,
  FormGroup,
  Input,
  Textarea,
  SubmitButton,
  ContactInfo,
  InfoItem,
  SocialLinks,
  SocialLink,
  GoldenLine,
} from "./styles";

export default function Contact() {
  const titleRef = useScrollReveal();
  const formRef = useScrollReveal({ threshold: 0.2 });
  const infoRef = useScrollReveal({ threshold: 0.3 });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Implementar envio do formulário
    console.log("Form submitted:", formData);
  };

  return (
    <Container id="contact">
      <GoldenLine $position="right" />

      <Title ref={titleRef}>Vamos criar algo incrível juntos</Title>

      <Form onSubmit={handleSubmit} ref={formRef}>
        <FormGroup>
          <Input
            type="text"
            name="name"
            placeholder="Seu nome"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </FormGroup>

        <FormGroup>
          <Input
            type="email"
            name="email"
            placeholder="Seu melhor email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </FormGroup>

        <FormGroup>
          <Input
            type="text"
            name="company"
            placeholder="Empresa (opcional)"
            value={formData.company}
            onChange={handleChange}
          />
        </FormGroup>

        <FormGroup>
          <Textarea
            name="message"
            placeholder="Conte sobre seu projeto..."
            value={formData.message}
            onChange={handleChange}
            rows="4"
            required
          />
        </FormGroup>

        <SubmitButton type="submit">Enviar Mensagem</SubmitButton>
      </Form>

      <ContactInfo ref={infoRef}>
        <InfoItem>
          <strong>Resposta em 24h</strong>
          <span>Retornamos rapidamente para entender sua necessidade</span>
        </InfoItem>
        <SocialLinks>
          <SocialLink
            href="https://www.linkedin.com/in/guilherme-vassoller-daros/"
            target="_blank"
          >
            LinkedIn
          </SocialLink>

          <SocialLink href="https://github.com/guiDaros" target="_blank">
            GitHub
          </SocialLink>

          <SocialLink
            href="https://www.instagram.com/guilherme.vdaros/"
            target="_blank"
          >
            Instagram
          </SocialLink>
        </SocialLinks>
      </ContactInfo>
    </Container>
  );
}
