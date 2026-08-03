import React from 'react';
import { Card } from 'antd';
import {
  SiHtml5, SiJavascript, SiReact, SiTypescript,
  SiNodedotjs, SiExpress, SiMongodb, SiMysql,
  SiPostman, SiGit, SiSqlite
} from "react-icons/si";
import { FaCss3Alt } from "react-icons/fa";
import { ApiOutlined } from '@ant-design/icons';
import './TechStack.css';

const { Meta } = Card;

const TechStack = () => {
  const technologies = [
    // Frontend
    { name: 'HTML5', icon: <SiHtml5 style={{ color: '#E34F26' }} /> },
    { name: 'CSS3', icon: <FaCss3Alt style={{ color: '#1572B6' }} /> },
    { name: 'JavaScript', icon: <SiJavascript style={{ color: '#F7DF1E' }} /> },
    { name: 'React', icon: <SiReact style={{ color: '#61DAFB' }} /> },
    { name: 'React Native', icon: <SiReact style={{ color: '#61DAFB' }} /> },
    { name: 'TypeScript', icon: <SiTypescript style={{ color: '#3178C6' }} /> },
    { name: 'Tailwind CSS', icon: <SiTypescript style={{ color: '#06B6D4' }} /> },

    // Backend 
    { name: 'Node.js', icon: <SiNodedotjs style={{ color: '#339933' }} /> },
    { name: 'Express', icon: <SiExpress style={{ color: '#ffffff' }} /> },
    { name: 'REST APIs', icon: <ApiOutlined style={{ color: '#0096D6' }} /> },

    // Bases de Datos
    { name: 'MongoDB', icon: <SiMongodb style={{ color: '#47A248' }} /> },
    { name: 'MySQL', icon: <SiMysql style={{ color: '#4479A1' }} /> },
    { name: 'SQLite', icon: <SiSqlite style={{ color: '#003B57' }} /> },

    // Tools
    { name: 'Postman', icon: <SiPostman style={{ color: '#FF6C37' }} /> },
    { name: 'Git', icon: <SiGit style={{ color: '#F05032' }} /> },
    { name: 'GitHub', icon: <SiGit style={{ color: '#181717' }} /> },
    
    // IA
    { name: 'IA Dev', icon: <ApiOutlined style={{ color: '#74aa9c' }} /> },
  ];

  return (
    <section id="skills" className="section container">
      <h2 className="section-title">Tech Stack</h2>
      <div className="tech-grid">
        {technologies.map((tech, index) => (
          <Card
            key={index}
            hoverable
            className="tech-card"
            variant="borderless"
          >
            <div className="tech-icon">{tech.icon}</div>
            <Meta title={<span className="tech-name">{tech.name}</span>} />
          </Card>
        ))}
      </div>
    </section>
  );
};

export default TechStack;