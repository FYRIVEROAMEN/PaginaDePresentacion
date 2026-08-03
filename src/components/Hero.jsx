import React from 'react';
import { Button } from 'antd';
import { GithubOutlined, LinkedinOutlined, DownOutlined } from '@ant-design/icons';
import { FaWhatsapp } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section" id="home">
      <div className="container hero-content">
        
        {/* Imagen de Perfil */}
        <div className="hero-image-wrapper animate-fade-in">
          <div className="profile-image">
            <img
              src="/perfil.png"
              alt="Facundo Yamil Rivero Amen"
            />
          </div>
        </div>

        {/* Texto y Acciones */}
        <div className="hero-text-wrapper animate-fade-in delay-100">
          <p className="greeting">Hola, soy</p>
          <h1 className="name">Facundo Yamil Rivero Amen</h1>
          <h2 className="title">Desarrollador Full Stack & Consultor de Proyectos</h2>
          
          <p className="description">
            Construyo puentes estratégicos entre las necesidades del negocio y las soluciones técnicas. 
            Desarrollador Full Stack graduado, especializado en el ecosistema JavaScript (React, Node.js, Express) 
            y complementado con formación en Gestión de Proyectos. Utilizo la Inteligencia Artificial y 
            herramientas de automatización (n8n) como copiloto para acelerar el desarrollo, depurar código 
            y entregar valor real desde el primer día.
          </p>

          <div className="hero-actions animate-fade-in delay-200">
            {/* 1. Botón Principal: Ir a Proyectos */}
            <Button
              type="primary"
              size="large"
              icon={<DownOutlined />}
              href="#projects"
              className="action-btn scroll-btn"
            >
              Ver Proyectos
            </Button>

            {/* 2. Botón WhatsApp */}
            <Button
              size="large"
              icon={<FaWhatsapp style={{ fontSize: '1.2rem' }} />}
              href="https://wa.me/5491158471339?text=Hola%20Facundo,%20vi%20tu%20portfolio%20y%20me%20gustaría%20contactarte."
              target="_blank"
              rel="noopener noreferrer"
              className="action-btn whatsapp-btn"
            >
              WhatsApp
            </Button>

            {/* 3. Botón GitHub */}
            <Button
              size="large"
              icon={<GithubOutlined />}
              href="https://github.com/FYRIVEROAMEN"
              target="_blank"
              rel="noopener noreferrer"
              className="action-btn outline-btn"
            >
              GitHub
            </Button>
            
            {/* 4. Botón LinkedIn */}
            <Button
              size="large"
              icon={<LinkedinOutlined />}
              href="https://www.linkedin.com/in/facundoyamilriveroamen/"
              target="_blank"
              rel="noopener noreferrer"
              className="action-btn outline-btn"
            >
              LinkedIn
            </Button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;