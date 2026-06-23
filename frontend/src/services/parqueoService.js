import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:4000/api/parqueo",
});

export const calcularParqueo = async (datos) => {
  const response = await API.post("/calcular", datos);
  return response.data;
};