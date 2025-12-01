import React, { useState, useEffect } from "react";
import { Nav, Logo, NavLinks, NavLink, LineIndicator } from "./styles";
import logoImg from '../../assets/icons/badge.svg'

export default function Header() {
  const [activeSection, setActiveSection] = useState("hero");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Detectar seção ativa
      const sections = ["hero", "philosophy", "process", "showcase", "contact"];
      const current = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });

      if (current) setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

const menuItems = [
  { id: 'philosophy', label: 'Filosofia' },
  { id: 'process', label: 'Processo' },
  { id: 'expertise', label: 'Expertise' }, 
  { id: 'contact', label: 'Contato' }
];

  return (
    <Nav $scrolled={isScrolled}>
      <Logo onClick={() => scrollToSection("hero")}>
          <img src={logoImg} alt="logo image" />
      </Logo>

      <NavLinks>
        {menuItems.map((item) => (
          <NavLink
            key={item.id}
            $active={activeSection === item.id}
            onClick={() => scrollToSection(item.id)}
          >
            {item.label}
            {activeSection === item.id && <LineIndicator />}
          </NavLink>
        ))}
      </NavLinks>
    </Nav>
  );
}
