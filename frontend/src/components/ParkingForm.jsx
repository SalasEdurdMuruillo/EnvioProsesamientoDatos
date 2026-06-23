import { useState } from "react";
import { calcularParqueo } from "../services/parqueoService";

export default function ParkingForm() {

  const [resultado, setResultado] = useState(null);

  const [formData, setFormData] = useState({
    placa: "",
    tipo: "carro",
    horas: "",
    minutos: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const data = await calcularParqueo({
        placa: formData.placa,
        tipo: formData.tipo,
        horas: Number(formData.horas),
        minutos: Number(formData.minutos)
      });

      setResultado(data);

    } catch (error) {

      console.error(error);

      alert("Error al conectar con la API");

    }

  };

  return (
    <>
      <div className="card">

        <h2>Registro de Vehículo</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="placa"
            placeholder="Placa"
            onChange={handleChange}
            required
          />

          <select
            name="tipo"
            onChange={handleChange}
          >
            <option value="Carro">
              Carro
            </option>

            <option value="Moto">
              Moto
            </option>
          </select>

          <input
            type="number"
            name="horas"
            placeholder="Horas"
            min="0"
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="minutos"
            placeholder="Minutos"
            min="0"
           max="59"
            onChange={handleChange}
            required
          />

          <button type="submit">
            Calcular
          </button>

        </form>

      </div>

      {resultado && (

        <div className="result-card">

          <h2>Resultado</h2>

          <p>
            <strong>Placa:</strong> {resultado.placa}
          </p>

          <p>
            <strong>Tipo:</strong> {resultado.tipo}
          </p>

          <p>
            <strong>Tarifa:</strong> ₡{resultado.tarifa}
          </p>

          <p>
            <strong>Tiempo:</strong> {resultado.tiempo}
          </p>

          <p>
            <strong>Horas cobradas:</strong> {resultado.horasCobradas}
          </p>

          <p>
            <strong>Total:</strong> ₡{resultado.total}
          </p>

        </div>

      )}
    </>
  );
}