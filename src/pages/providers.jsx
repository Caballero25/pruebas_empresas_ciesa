"use client"

import { useEffect, useState } from "react"
import { apiGet, apiJson } from "../lib/api.js"

export default function Providers() {
  const [items, setItems] = useState([])
  const [form, setForm] = useState({
    codigo: "",
    ruc: "",
    nombre: "",
    correo: "",
  })
  const [error, setError] = useState("")

  async function load() {
    const data = await apiGet("/api/proveedores")
    setItems(data.data)
  }

  useEffect(() => {
    load()
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    setError("")
    try {
      await apiJson("/api/proveedores", "POST", form)
      setForm({ codigo: "", ruc: "", nombre: "", correo: "" })
      load()
    } catch (e) {
      setError("No se pudo crear el proveedor. Verifica los datos.")
    }
  }

  return (
    <div>
      <h2 className="h5">Proveedores</h2>
      <div className="row g-3">
        <div className="col-12 col-lg-5">
          <div className="card">
            <div className="card-body">
              <h6 className="card-title">Nuevo proveedor</h6>
              <form onSubmit={handleSubmit}>
                <div className="mb-2">
                  <label className="form-label">Código</label>
                  <input
                    className="form-control"
                    value={form.codigo}
                    onChange={(e) => setForm({ ...form, codigo: e.target.value })}
                    required
                  />
                </div>
                <div className="mb-2">
                  <label className="form-label">RUC</label>
                  <input
                    className="form-control"
                    value={form.ruc}
                    onChange={(e) => setForm({ ...form, ruc: e.target.value })}
                    required
                  />
                </div>
                <div className="mb-2">
                  <label className="form-label">Nombre</label>
                  <input
                    className="form-control"
                    value={form.nombre}
                    onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                    required
                  />
                </div>
                <div className="mb-2">
                  <label className="form-label">Correo</label>
                  <input
                    type="email"
                    className="form-control"
                    value={form.correo}
                    onChange={(e) => setForm({ ...form, correo: e.target.value })}
                    required
                  />
                </div>
                {error && <div className="alert alert-danger">{error}</div>}
                <div className="d-flex justify-content-end">
                  <button className="btn btn-dark" type="submit">
                    Guardar
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-7">
          <div className="table-responsive">
            <table className="table align-middle">
              <thead>
                <tr>
                  <th>Código</th>
                  <th>Nombre</th>
                  <th>RUC</th>
                  <th>Correo</th>
                </tr>
              </thead>
              <tbody>
                {items?.map((p) => (
                  <tr key={p.id}>
                    <td>{p.codigo}</td>
                    <td>{p.nombre}</td>
                    <td>{p.ruc}</td>
                    <td>{p.correo}</td>
                  </tr>
                ))}
                {items?.length === 0 && (
                  <tr>
                    <td colSpan={4}>Aún no hay proveedores.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
