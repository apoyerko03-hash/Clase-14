import React, { useState, useEffect } from 'react';
import '../styles/Triangulo3D.scss';

const TrianguloColorCambiante: React.FC = () => {

  const [matiz, setMatiz] = useState<number>(0);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setMatiz((prevMatiz) => (prevMatiz + 30) % 360);
    }, 1000);

    return () => clearInterval(intervalo);
  }, []);


  const colores = [
    `hsl(${matiz}, 70%, 50%)`,
    `hsl(${matiz}, 80%, 40%)`,
    `hsl(${matiz}, 60%, 60%)`,
    `hsl(${matiz}, 50%, 45%)`,
  ];

  return (
    <div className="contenedor-triangulo">
      <h2>Triángulo de Color Cambiante</h2>
      
      <div className="escena-3d">
        <div className="triangulo-3d">

          {colores.map((color, index) => (
            <div
              key={index}
              className={`cara cara-${index + 1}`}
              style={{ borderBottomColor: color }}
            />
          ))}
        </div>
      </div>

      <div className="controles">
        <p>Matiz actual: {matiz}° (Cambiando cada segundo)</p>
      </div>
    </div>
  );
};

export default TrianguloColorCambiante;
