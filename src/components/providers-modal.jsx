"use client";

import { useEffect, useState } from "react";
import { apiGet, apiJson } from "../lib/api.js";

export default function ProvidersModal({ product, onClose, all }) {
  const [providers, setProviders] = useState([]);
  //const [all, setAll] = useState([]);
  const [selected, setSelected] = useState("");

  useEffect(() => {
    apiGet(`/api/productos/${product.id}/providers`).then((d) =>
      setProviders(d.data)
    );
    //apiJson(`/api/empresas/allEmpresas`, "POST", {}).then((d) => setAll(d.data))
  }, [product.id]);

  async function handleAdd(e) {
    e.preventDefault();
    if (!selected) return;
    const r = await apiJson(`/api/productos/${product.id}/providers`, "POST", {
      providerId: Number(selected),
    });
    setProviders(r.proveedores);
    setSelected("");
  }

  return (
    <>
      {/* Overlay propio: encima de la página, debajo del modal */}
      <div
        className="position-fixed top-0 start-0 w-100 h-100"
        style={{ background: "rgba(0,0,0,.45)", zIndex: 1040 }}
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className="modal show d-block"
        style={{ zIndex: 1060 }}
        tabIndex="-1"
        role="dialog"
        aria-modal="true"
        aria-labelledby="provTitle"
      >
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="provTitle">
                Proveedores de {product?.nombre}
              </h5>
              <button
                type="button"
                className="btn-close"
                aria-label="Cerrar"
                onClick={onClose}
              ></button>
            </div>
            <div className="modal-body">
              <div className="mb-3 d-flex gap-2">
                {all.length > 0 ? (
                  <>
                    <select
                      className="form-select"
                      value={selected ?? ""}
                      onChange={(e) =>
                        setSelected(
                          e.target.value === "" ? "" : Number(e.target.value)
                        )
                      }
                    >
                      <option value="">Selecciona proveedor</option>
                      {all
                        .filter((p) => !providers?.some((pp) => pp.pre_empresa_id === p.pre_empresa_id))
                        .map((p) => (
                          <option key={p.pre_empresa_id} value={p.pre_empresa_id}>
                            {p.razon_social} {p.ruc}
                          </option>
                        ))}
                    </select>

                    <button
                      className="btn btn-outline-primary"
                      onClick={handleAdd}
                      disabled={!selected}
                    >
                      Agregar
                    </button>
                  </>
                ) : (
                  <p>Cargando proveedores</p>
                )}
              </div>

              <div className="table-responsive">
                <table className="table table-sm">
                  <thead>
                    <tr>
                      <th>Código</th>
                      <th>Nombre</th>
                      <th>RUC</th>
                    </tr>
                  </thead>
                  <tbody>
                    {providers?.map((p) => (
                      <tr key={p.pre_empresa_id}>
                        <td>{p.code}</td>
                        <td>{p.razon_social}</td>
                        <td>{p.ruc}</td>
                      </tr>
                    ))}
                    {providers?.length === 0 && (
                      <tr>
                        <td colSpan={4}>Sin proveedores aún.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={onClose}>
                Cerrar
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
