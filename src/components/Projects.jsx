import React from 'react';
import { Card, Tag } from 'antd';
import { GithubOutlined, GlobalOutlined, CodeOutlined, KeyOutlined } from '@ant-design/icons';
import './Projects.css';

const { Meta } = Card;

const Projects = () => {
  const projectList = [
    {
      title: 'Volter Soluciones - Servicios Técnicos',
      badge: { text: '🚀 Cliente Activo', color: 'green' },
      description: 'Sitio web institucional modular y catálogo de servicios para empresa de electricidad, climatización y mantenimiento técnico. Desplegado en Vercel con dominio propio y arquitectura preparada para la generación automática de presupuestos en PDF con Python.',
      technologies: ['React', 'Vite', 'CSS3', 'Lucide React'],
      image: '/volterSoluciones.png',
      repoLink: 'https://github.com/FYRIVEROAMEN/VolterSoluciones',
      demoLink: 'https://www.voltersoluciones.com'
    },
    {
      title: 'StockShop - Stock y Ecommerce',
      badge: { text: '🚀  Clientes ACTIVOS', color: 'green' },
      description: 'Sistema integral de gestión de stock, ventas y clientes mobile-first para comercios retail. Incluye escáner de código de barras, gestión de cobros parciales y deudas, con arquitectura multi-tenant replicable para múltiples locales.',
      technologies: ['React', 'TailwindCSS', 'Supabase', 'Vite'],
      image: '/Stockflowmobile.png',
      repoLink: 'https://github.com/FYRIVEROAMEN',
      demoLink: 'https://www.stockshop.com.ar',
      credentials: { user: 'facundoyamilrivero@gmail.com', pass: 'Unarefacil2!' } // ✅ Credenciales
    },
    {
      title: 'CRM Taller Mecánico',
      badge: { text: '🔧 Freelance - En Producción', color: 'blue' },
      description: 'Desarrollo independiente de software para gestión de turnos y stock. Realicé el relevamiento de requerimientos con el cliente y los transformé en una solución técnica robusta con autenticación segura y reportes en PDF. Actualmente en fase de testing y ajustes finales.',
      technologies: ['React', 'Node.js', 'Express', 'SQLite3'],
      image: '/clpTaller.png',
      repoLink: 'https://github.com/FYRIVEROAMEN/ClpTallerCrm',
      demoLink: 'https://clptallercrm.onrender.com/'
    },
    {
      title: 'Chocorlatte - POS Gelato & Coffee',
      badge: { text: '🎨 Demo UI/UX Comercial', color: 'purple' },
      description: 'Sistema POS mobile-first para heladerías y cafeterías de alta gama. Incluye facturación en mostrador, integración con PedidosYa, selección de formatos con restricciones dinámicas de sabores, control multi-sucursal, roles y analítica visual de ventas.',
      technologies: ['React 19', 'TypeScript', 'TailwindCSS', 'Vite'],
      image: '/demochocorlatte.png',
      repoLink: 'https://github.com/FYRIVEROAMEN/Chocorlatte',
      demoLink: 'https://chocorlatte.vercel.app/'
    },
    {
      title: 'Integrador E-commerce "Celulares Boedo"',
      badge: { text: '🎓 Proyecto Académico', color: 'orange' },
      description: 'E-commerce dinámico en React con catálogo filtrable y gestión de stock en tiempo real mediante MockAPI. Diseñado con una arquitectura escalable, preparado para su evolución a un stack Full Stack completo con Node.js y MongoDB.',
      technologies: ['React', 'JavaScript', 'Vite', 'MockAPI'],
      image: '/CELULARESBoedo.png',
      repoLink: 'https://github.com/FYRIVEROAMEN/integrador-frontend-ecommerce',
      demoLink: 'https://integrador-frontend-ecommerce.onrender.com/'
    },
    {
      title: 'Control de Gastos Familiar',
      badge: { text: '🛠️ Proyecto Personal', color: 'blue' },
      description: 'Aplicación financiera privada para la gestión de fondos comunes. Implementé una lógica compleja de tracking de préstamos y estados de cuenta, orquestando herramientas de IA para lograr una solución eficiente y segura.',
      technologies: ['React', 'Vite', 'LocalStorage', 'IA'],
      image: '/gastos.png',
      repoLink: 'https://github.com/facundoamenrivero-blip/controlDeGastosLos7',
      demoLink: 'https://controldegastoslos7.onrender.com/'
    }
  ];

  return (
    <section id="projects" className="section container">
      <h2 className="section-title animate-fade-in">Proyectos Destacados</h2>

      <div className="projects-grid animate-fade-in delay-200">
        {projectList.map((project, index) => (
          <Card
            key={index}
            className="project-card"
            variant="borderless"
            cover={
              <div className="project-cover">
                {/* 1. Badge de credenciales en la IMAGEN (Esquina superior izquierda) */}
                {project.credentials && (
                  <span className="credentials-badge">
                    <KeyOutlined /> Demo: {project.credentials.user} / {project.credentials.pass}
                  </span>
                )}
                
                <img
                  src={project.image}
                  alt={`Captura de ${project.title}`}
                  className="project-image"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="project-placeholder">
                  <CodeOutlined className="project-placeholder-icon" />
                </div>
                
                {/* 2. Badge de estado (Esquina superior derecha) */}
                {project.badge && (
                  <span className={`project-badge badge-${project.badge.color}`}>
                    {project.badge.text}
                  </span>
                )}
              </div>
            }
            actions={[
              <a href={project.repoLink} target="_blank" rel="noopener noreferrer" key="github">
                <GithubOutlined /> Código
              </a>,
              <a href={project.demoLink} target="_blank" rel="noopener noreferrer" key="demo">
                <GlobalOutlined /> Ver Demo
              </a>
            ]}
          >
            <Meta
              title={<span className="project-title">{project.title}</span>}
              description={
                <div className="project-desc">
                  <p>{project.description}</p>
                  
                  {/* 3. Caja de credenciales en la DESCRIPCIÓN (Por si no vieron el badge de arriba) */}
                  {project.credentials && (
                    <div className="credentials-box">
                      <KeyOutlined style={{ fontSize: '1.1rem' }} />
                      <span>
                        <strong>Acceso Demo:</strong> {project.credentials.user} / {project.credentials.pass}
                      </span>
                    </div>
                  )}

                  <div className="project-tags">
                    {project.technologies.map((tech, i) => (
                      <Tag color="blue" key={i}>{tech}</Tag>
                    ))}
                  </div>
                </div>
              }
            />
          </Card>
        ))}
      </div>
    </section>
  );
};

export default Projects;