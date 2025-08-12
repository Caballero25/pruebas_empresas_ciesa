"use client"

import { useEffect, useMemo, useState } from "react"
import ProvidersModal from "./providers-modal.jsx"
import { getTotalEmpresasApi, getAllEmpresasApi } from "./empresas.js"

export default function ProductTable({ items, onRefresh }) {
  console.log(items)
  const [q, setQ] = useState("")
  const [sellProduct, setSellProduct] = useState(null)
  const [provProduct, setProvProduct] = useState(null)
  const [all, setAll] = useState([]);

  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase()
    if (!t) return items
    return items.filter((p) => p.nombre.toLowerCase().includes(t) || p.codigo.toLowerCase().includes(t))
  }, [items, q])

  function Badge({ p }) {
    const danger = p.stock <= p.existenciaMinima
    return <span className={`badge ${danger ? "text-bg-danger" : "text-bg-secondary"}`}>{p.stock}</span>
  }
  useEffect(()=>{
        const getAllEmpresasGlobal = async () => {
          let aux = [];
          const totalEmpresas = await getTotalEmpresasApi();
          if (totalEmpresas.success) {
            const totalPaginas = Math.ceil(totalEmpresas.data / 100);
            for (let index = 1; index <= totalPaginas; index++) {
              const res = await getAllEmpresasApi(index, 100, true);
              if (res.success) aux = [...aux, ...res.data];
            }
          }
          setAll(aux);
        };
        getAllEmpresasGlobal();
  },[])

  return (
    <div>
      <div className="d-flex gap-2 mb-3">
        <input
          placeholder="Buscar por nombre o código"
          className="form-control"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          aria-label="Buscar producto"
        />
        <button className="btn btn-outline-secondary" onClick={() => onRefresh()}>
          Recargar
        </button>
      </div>
      <div className="table-responsive">
        <table className="table align-middle">
          <thead>
            <tr>
              <th>Código</th>
              <th>Producto</th>
              <th>Stock</th>
              <th>Mín</th>
              <th>Máx</th>
              <th>Proveedores</th>
              <th className="text-end">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filtered?.map((p) => (
              <tr key={p.id} className={p.stock <= p.existenciaMinima ? "table-danger" : ""}>
                <td>{p.codigo}</td>
                <td>{p.nombre}</td>
                <td>
                  <Badge p={p} />
                </td>
                <td>{p.existenciaMinima}</td>
                <td>{p.existenciaMaxima}</td>
                <td>
                  {p.proveedores?.length ? (
                    <span className="badge text-bg-info">{p.proveedores.length}</span>
                  ) : (
                    <span className="text-muted">0</span>
                  )}
                </td>
                <td className="text-end">
                  <div className="btn-group">
                    <button
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => setProvProduct(p)}
                      aria-label={`Ver proveedores de ${p.nombre}`}
                    >
                      Proveedores
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered?.length === 0 && (
              <tr>
                <td colSpan={7}>Sin resultados.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {provProduct && <ProvidersModal product={provProduct} onClose={() => setProvProduct(null)} all={all} />}
    </div>
  )
}
