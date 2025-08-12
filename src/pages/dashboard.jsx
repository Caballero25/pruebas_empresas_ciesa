"use client";

import { useEffect, useMemo, useState } from "react";
import { apiGet } from "../lib/api.js";

export default function Dashboard() {
  const [products, setProducts] = useState([]);
  const [providers, setProviders] = useState([]);
  const [totalProviders, setTotalProviders] = useState(0);

  useEffect(() => {
    apiGet("/api/productos").then((d) => setProducts(d.data));
    apiGet("/api/empresas/totalEmpresas").then((d) => setProviders(d.data));
    apiGet("/api/empresas/totalEmpresas").then((d) => setTotalProviders(d.data));
  }, []);

  const stats = useMemo(() => {
    const totalProductos = products?.length;
    const bajoStock = products?.filter(
      (p) => p.stock <= p.existenciaMinima
    ).length;
    const totalProveedores = providers?.length;
    const totalStock = products?.reduce((acc, p) => acc + p.stock, 0);
    return { totalProductos, bajoStock, totalProveedores, totalStock };
  }, [products, providers]);

  return (
    <div className="container-fluid">
      <div className="row g-3">
        <div className="col-12 col-md-6 col-xl-3">
          <div className="card h-100">
            <div className="card-body">
              <h6 className="card-title">Productos</h6>
              <div className="display-6">{stats.totalProductos}</div>
            </div>
          </div>
        </div>
        <div className="col-12 col-md-6 col-xl-3">
          <div className="card h-100">
            <div className="card-body">
              <h6 className="card-title">En mínimo</h6>
              <div className="display-6">{stats.bajoStock}</div>
            </div>
          </div>
        </div>
        <div className="col-12 col-md-6 col-xl-3">
          <div className="card h-100">
            <div className="card-body">
              <h6 className="card-title">Proveedores</h6>
              <div className="display-6">{totalProviders}</div>
            </div>
          </div>
        </div>
        <div className="col-12 col-md-6 col-xl-3">
          <div className="card h-100">
            <div className="card-body">
              <h6 className="card-title">Stock total</h6>
              <div className="display-6">{stats.totalStock}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <h5>Alertas</h5>
        <ul className="list-group">
          {products?.length ? (
            products
              ?.filter((p) => p.stock <= p.existenciaMinima)
              .slice(0, 8)
              .map((p) => (
                <li
                  key={p.id}
                  className="list-group-item d-flex justify-content-between align-items-center"
                >
                  <span>
                    {p.nombre} ({p.codigo})
                  </span>
                  <span className="badge text-bg-danger">
                    Stock: {p.stock} / Mín: {p.existenciaMinima}
                  </span>
                </li>
              ))
          ) : (
            <li className="list-group-item">Sin alertas por ahora.</li>
          )}
          {products?.length ? (
            products?.filter((p) => p.stock <= p.existenciaMinima).length ===
              0 && <li className="list-group-item">Sin alertas por ahora.</li>
          ) : (
            <li className="list-group-item">Sin alertas por ahora.</li>
          )}
        </ul>
      </div>
    </div>
  );
}
