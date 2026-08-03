import React from 'react';
import { Button } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';


const VideoPresentation = () => {
  return (
    <div className="page-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div className="container" style={{ flex: 1, paddingTop: '4rem', paddingBottom: '4rem' }}>
        <Link to="/">
          <Button type="text" icon={<ArrowLeftOutlined />} style={{ marginBottom: '2rem', color: 'var(--text-color)' }}>
            Volver al inicio
          </Button>
        </Link>


        <div className="section-title animate-fade-in delay-100">Video Presentación</div>

        <div className="video-wrapper animate-fade-in delay-200" style={{
          maxWidth: '800px',
          margin: '0 auto',
          backgroundColor: 'var(--card-bg)',
          borderRadius: '12px',
          padding: '2rem',
          border: '1px solid var(--border-color)',
          textAlign: 'center'
        }}>
          <p style={{ marginBottom: '2rem', fontSize: '1.1rem' }}>
            Aquí puedes agregar tu video de presentación. Reemplaza este marcador visual con una etiqueta <code style={{ backgroundColor: 'var(--bg-color)', padding: '0.2rem 0.4rem', borderRadius: '4px' }}>&lt;video&gt;</code> o un iframe de YouTube.
          </p>

          <div style={{
            width: '100%',
            aspectRatio: '16 / 9',
            backgroundColor: 'var(--bg-color)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '8px',
            border: '2px dashed var(--border-color)',
            color: 'var(--text-color)'
          }}>
            [ Espacio de Video - Cargar archivo aquí ]
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default VideoPresentation;
