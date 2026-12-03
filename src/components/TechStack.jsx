import React from 'react';
import { Card } from 'antd';
import {
  SiHtml5, SiJavascript, SiReact, SiTypescript, SiTailwindcss,
  SiNodedotjs, SiExpress, SiPython,
  SiMongodb, SiMysql, SiSqlite, SiPostgresql, SiSupabase,
  SiPostman, SiGit, SiGithub, SiCloudflare, SiVercel
} from "react-icons/si";
import { FaCss3Alt } from "react-icons/fa";
import { ApiOutlined, RobotOutlined } from '@ant-design/icons';
import './TechStack.css';

const { Meta } = Card;

const TechStack = () => {
  const technologies = [
    // Frontend
    { name: 'HTML5', icon: <SiHtml5 style={{ color: '#E34F26' }} /> },
    { name: 'CSS3', icon: <FaCss3Alt style={{ color: '#1572B6' }} /> },
    { name: 'JavaScript', icon: <SiJavascript style={{ color: '#F7DF1E' }} /> },
    { name: 'TypeScript', icon: <SiTypescript style={{ color: '#3178C6' }} /> },
    { name: 'React', icon: <SiReact style={{ color: '#61DAFB' }} /> },
    { name: 'React Native', icon: <SiReact style={{ color: '#61DAFB' }} /> },
    { name: 'Tailwind CSS', icon: <SiTailwindcss style={{ color: '#06B6D4' }} /> },

    // Backend
    { name: 'Node.js', icon: <SiNodedotjs style={{ color: '#339933' }} /> },
    { name: 'Express', icon: <SiExpress style={{ color: '#FFFFFF' }} /> },
    { name: 'Python', icon: <SiPython style={{ color: '#3776AB' }} /> },
    { name: 'REST APIs', icon: <ApiOutlined style={{ color: '#0096D6' }} /> },

    // Bases de Datos
    { name: 'PostgreSQL', icon: <SiPostgresql style={{ color: '#4169E1' }} /> },
    { name: 'Supabase', icon: <SiSupabase style={{ color: '#3ECF8E' }} /> },
    { name: 'MySQL', icon: <SiMysql style={{ color: '#4479A1' }} /> },
    { name: 'MongoDB', icon: <SiMongodb style={{ color: '#47A248' }} /> },
    { name: 'SQLite', icon: <SiSqlite style={{ color: '#38BDF8' }} /> },

    // Cloud, DevOps & Tools
    { name: 'Git', icon: <SiGit style={{ color: '#F05032' }} /> },
    { name: 'GitHub', icon: <SiGithub style={{ color: '#F3F4F6' }} /> },
    { name: 'Cloudflare', icon: <SiCloudflare style={{ color: '#F38020' }} /> },
    { name: 'Vercel', icon: <SiVercel style={{ color: '#FFFFFF' }} /> },
    { name: 'Postman', icon: <SiPostman style={{ color: '#FF6C37' }} /> },

    // IA
    { name: 'IA Dev', icon: <RobotOutlined style={{ color: '#74aa9c' }} /> },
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