import React, { useState } from 'react';
import '../styles/Triangulo3D.scss';


const TrianguloArmonizador: React.FC = () => {
  // inicializado en 180
  const [matiz, setMatiz] = useState<number>(180);

  const obtenerColoresArmonizados = (h: number) => [
    { tipo: 'Base', color: `hsl(${h}, 70%, 50%)` },
    { tipo: 'Complementario', color: `hsl(${(h + 180) % 360}, 70%, 50%)` },
    { tipo: 'Triada A', color: `hsl(${(h + 120) % 360}, 70%, 50%)` },
    { tipo: 'Triada B', color: `hsl(${(h + 240) % 360}, 70%, 50%)` },
  ];

  const colores = obtenerColoresArmonizados(matiz);

  return (
    <div className="contenedor-triangulo">
      <h2>Triángulo Armonizador 3D</h2>
      
      <div className="escena-3d">
        <div className="triangulo-3d">
          {/* Mapeo */}
          {colores.map((c, index) => (
            <div
              key={c.tipo}
              className={`cara cara-${index + 1}`}
              style={{ borderBottomColor: c.color }}
            >
            </div>
          ))}
        </div>
      </div>

      <div className="controles">
        <label htmlFor="hue-slider">Ajustar Matiz: </label>
        <input
          id="hue-slider"
          type="range"
          min="0"
          max="360"
          value={matiz}
          onChange={(e) => setMatiz(Number(e.target.value))}
        />
        <p>Color actual: {matiz}</p>
      </div>
    </div>
  );
};

export default TrianguloArmonizador;
