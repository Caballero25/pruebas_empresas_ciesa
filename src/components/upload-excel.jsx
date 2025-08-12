"use client"

import { useState } from "react"
import { apiForm } from "../lib/api.js"

export default function UploadExcel() {
  const [file, setFile] = useState(null)
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleUpload(e) {
    e.preventDefault()
    if (!file) return
    setLoading(true)
    setMessage("")
    const fd = new FormData()
    fd.append("file", file)
    try {
      const res = await apiForm("/api/productos/upload-excel", fd)
      setMessage(`Productos actualizados: ${res.updated}`)
      setFile(null)
    } catch (e) {
      setMessage("No se pudo procesar el archivo.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="card">
      <div className="card-body">
        <h6 className="card-title">Carga de Excel de productos</h6>
        <p className="text-muted">
          Columnas esperadas: codigo, producto (o nombre), stock, existencia_minima, existencia_maxima.
        </p>
        <form onSubmit={handleUpload} className="d-flex gap-2 align-items-center">
          <input
            type="file"
            accept=".xlsx,.xls"
            className="form-control"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            aria-label="Archivo Excel"
          />
          <button className="btn btn-dark" disabled={!file || loading}>
            {loading ? "Subiendo..." : "Subir"}
          </button>
        </form>
        {message && <div className="alert alert-info mt-3 mb-0">{message}</div>}
      </div>
    </div>
  )
}
