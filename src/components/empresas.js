import axios from "axios";

const BASE_URL = `https://empresas-ciesa-api-production.up.railway.app/api/empresas`;
//const BASE_URL = `http://localhost:7001/api/empresas`;

export const createEmpresaApi = async (data) => {
  try {
    const res = await axios.post(`${BASE_URL}/`, data, {
      headers: { "Content-Type": "application/json" },
      withCredentials: true,
    });
    return res.data;
  } catch (e) {
    console.log(e);
    return { success: false, message: e.message, data: [] };
  }
};

export const updateEmpresaApi = async (data) => {
  try {
    const res = await axios.put(`${BASE_URL}/`, data, {
      headers: { "Content-Type": "application/json" },
      withCredentials: true,
    });
    return res.data;
  } catch (e) {
    console.log(e);
    return { success: false, message: e.message, data: [] };
  }
};

export const getAllEmpresasApi = async (page, pageSize, estado, categoria) => {
  const data = {
    page,
    pageSize,
    estado,
    categoria,
  };
  try {
    const res = await axios.post(`${BASE_URL}/allEmpresas`, data, {
      headers: { "Content-Type": "application/json" },
      withCredentials: true,
    });
    return res.data;
  } catch (e) {
    console.log(e);
    return { success: false, message: e.message, data: [] };
  }
};

export const getTotalEmpresasApi = async (categoria) => {
  const params = new URLSearchParams();
  if (categoria) params.append("categoria", categoria);

  const queryString = params.toString();
  const url_ = `${BASE_URL}/totalEmpresas${
    queryString ? `?${queryString}` : ""
  }`;
  try {
    const res = await axios.get(url_, {
      headers: { "Content-Type": "application/json" },
      withCredentials: true,
    });
    return res.data;
  } catch (e) {
    console.log(e);
    return { success: false, message: e.message, data: [] };
  }
};

export const SyncEmpresasFromExcel = async (data) => {
  try {
    const res = await axios.post(
      `${BASE_URL}/POSTAsyncEmpresasFromExcel`,
      { empresas: data },
      {
        headers: { "Content-Type": "application/json" },
        withCredentials: true,
      }
    );
    return res.data;
  } catch (e) {
    console.log(e);
    return { success: false, message: e.message, data: [] };
  }
};

export const buscarEmpresasApi = async (query) => {
  try {
    const res = await axios.get(
      `${BASE_URL}/buscar?q=${encodeURIComponent(query)}`,
      {
        headers: { "Content-Type": "application/json" },
        withCredentials: true,
      }
    );
    return res.data;
  } catch (e) {
    console.log(e);
    return { success: false, message: e.message, data: [] };
  }
};
