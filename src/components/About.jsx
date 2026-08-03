import React from 'react';
import { TeamOutlined, RobotOutlined, ProjectOutlined } from '@ant-design/icons';
import './About.css';

const About = () => {
  // Reemplazamos los "logros" por tus habilidades diferenciadoras
  const highlights = [
    {
      icon: <TeamOutlined />,
      value: 'Puente Técnico',
      label: 'Negocio & Código'
    },
    {
      icon: <RobotOutlined />,
      value: 'IA Generativa',
      label: 'Copiloto de Desarrollo'
    },
    {
      icon: <ProjectOutlined />,
      value: 'Gestión PMI',
      label: 'Scrum & Agile'
    }
  ];

  return (
    <section id="about" className="section container">
      <h2 className="section-title animate-fade-in">Sobre Mí</h2>
      
      <div className="about-content animate-fade-in delay-100">
        <div className="about-text">
          <p>
            Soy <strong>Desarrollador Full Stack graduado</strong> con experiencia práctica en soporte 
            funcional, diagnóstico de fallas y atención directa al usuario. Mi trayectoria en roles 
            técnicos y comerciales me ha enseñado a detectar necesidades específicas del cliente y 
            traducirlas en requerimientos técnicos claros (<strong>Historias de Usuario, DoD, Project Charter</strong>).
          </p>

          <p>
            Actualmente, combino mi trabajo como <strong>Freelance</strong> con una formación avanzada 
            en <strong>Gestión de Proyectos</strong> (metodologías ágiles y predictivas PMI) en Educación IT. 
            Me especializo en crear interfaces dinámicas con <strong>React</strong> y APIs robustas con <strong>Node.js y Express</strong>, 
            complementando mi perfil con <strong>MySQL</strong>.
          </p>

          <p>
            Mi diferencial es la capacidad de integrar herramientas de <strong>IA Generativa</strong> como 
            copiloto estratégico para optimizar la productividad, siempre con criterio técnico y validación 
            humana para mantener la calidad y seguridad del código. Busco unirme a un equipo donde pueda 
            aportar mi compromiso con los resultados, aprender de profesionales experimentados y crecer 
            técnicamente en <strong>proyectos de impacto real</strong>.
          </p>
        </div>

        {/* Tarjetas de habilidades diferenciadoras */}
        <div className="about-stats">
          {highlights.map((item, index) => (
            <div key={index} className="stat-card">
              <div className="stat-icon">{item.icon}</div>
              <div className="stat-value">{item.value}</div>
              <div className="stat-label">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;