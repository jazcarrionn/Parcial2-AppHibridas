import api from "./axiosInstance";

export const getAllServicios = async () => {
  try {
    const response = await api.get("/servicios");
    return response.data;
  } catch (error) {
    console.error("Error al obtener servicios:", error);
    throw error;
  }
};
