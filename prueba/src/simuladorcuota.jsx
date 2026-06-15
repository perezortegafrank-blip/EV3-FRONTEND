import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function SimuladorCredito() {
  const [nombre, setNombre] = useState('');
  const [monto, setMonto] = useState('');
  const [tasa, setTasa] = useState('');
  const [plazo, setPlazo] = useState('');
  const [cuota, setCuota] = useState(null);

  const bloquearTeclasEntero = (e) => {
    if (['e', 'E', '+', '-', '.', ','].includes(e.key)) {
      e.preventDefault();
    }
  };
  const bloquearTeclasDecimal = (e) => {
    if (['e', 'E', '+', '-'].includes(e.key)) {
      e.preventDefault();
    }
  };

  const validarEntrada = (valor, setter) => {
    if (valor === '' || Number(valor) >= 0) {
      setter(valor);
    }
  };

  const calcularCuota = () => {
    const numMonto = Math.max(0, parseFloat(monto) || 0);
    const numTasa = Math.max(0, parseFloat(tasa) || 0);
    const numPlazo = Math.max(1, parseInt(plazo) || 1); // El plazo minimo debe ser 1

    const resultado = (numMonto + (numMonto * (numTasa / 100))) / numPlazo;
    setCuota(resultado);
  };

  const obtenerClaseAlerta = (valor) => {
    if (valor > 250000) return 'alert alert-danger mt-3 mb-0'; 
    if (valor >= 100000 && valor <= 250000) return 'alert alert-warning mt-3 mb-0'; 
    return 'alert alert-secondary mt-3 mb-0'; 
  };
  
  return (
    <div className="container mt-5" style={{ maxWidth: '600px' }}>
      <div className="card shadow">
        <div className="card-header bg-dark text-white">
          <h3 className="mb-0 text-center">Simulador de Cuotas de Crédito</h3>
        </div>
        <div className="card-body">
          
          <div className="mb-3">
            <label className="form-label fw-bold">Nombre del Cliente:</label>
            <input 
              type="text" 
              className="form-control" 
              value={nombre} 
              onChange={(e) => setNombre(e.target.value)} 
              placeholder="Ej: Juan Perez"
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold">Monto del Préstamo:</label>
            <input 
              type="number" 
              min="0" 
              className="form-control" 
              value={monto} 
              onKeyDown={bloquearTeclasEntero}
              onChange={(e) => validarEntrada(e.target.value, setMonto)} 
              placeholder="Ej: 5000000"
            />
          </div>
          
          <div className="mb-3">
            <label className="form-label fw-bold">Tasa de Interés Mensual (%):</label>
            <input 
              type="number" 
              min="0" 
              className="form-control" 
              value={tasa} 
              onKeyDown={bloquearTeclasDecimal}
              onChange={(e) => validarEntrada(e.target.value, setTasa)} 
              placeholder="Ej: 1.5"
            />
          </div>
          
          <div className="mb-3">
            <label className="form-label fw-bold">Plazo en Meses (Entero):</label>
            <input 
              type="number" 
              min="1" 
              className="form-control" 
              value={plazo} 
              onKeyDown={bloquearTeclasEntero}
              onChange={(e) => validarEntrada(e.target.value, setPlazo)} 
              placeholder="Ej: 24"
            />
          </div>

          <button className="btn btn-primary w-100 fw-bold" onClick={calcularCuota}>
            Simular Cuota
          </button>
          
          {cuota !== null && (
            <div className={obtenerClaseAlerta(cuota)}>
              <h4 className="text-center mb-0">Cuota Mensual: ${cuota.toFixed(0)}</h4>
            </div>
          )}
          
        </div>
      </div>
    </div>
  );
}