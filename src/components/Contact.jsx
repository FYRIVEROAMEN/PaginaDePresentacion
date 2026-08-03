import React from 'react';
import { Button } from 'antd';
import { MailOutlined, GithubOutlined, LinkedinOutlined } from '@ant-design/icons';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="section container">
      <div className="contact-box animate-fade-in delay-100">
        <h2 className="section-title">Contáctame</h2>
        <p className="contact-desc">
          Actualmente estoy abierto a nuevas oportunidades de trabajo y colaboración.
          Si tienes una pregunta, un proyecto en mente o simplemente quieres saludar,
          ¡no dudes en enviarme un mensaje!
        </p>

        <div className="contact-actions">
          <Button
            type="primary"
            size="large"
            icon={<MailOutlined />}
            href="mailto:contacto@facundorivero.com"
            className="action-btn"
          >
            Enviar Email
          </Button>
        </div>

        <div className="contact-social">
          <a href="https://github.com/FYRIVEROAMEN" target="_blank" rel="noreferrer" className="social-link">
            <GithubOutlined />
          </a>
          <a href="https://www.linkedin.com/in/facundoyamilriveroamen/" target="_blank" rel="noreferrer" className="social-link">
            <LinkedinOutlined />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
