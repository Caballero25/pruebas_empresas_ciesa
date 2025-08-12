"use client"

import { useState } from "react"
import { apiJson } from "../lib/api.js"

export default function SellModal({ product, onClose, onSold }) {
  const [qty, setQty] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  async function handleSell(e) {
    e.preventDefault()
    setLoading(true)
    setError("")
    try {
      const updated = await apiJson(`/api/productos/${product.id}/sell`, "PATCH", {
        quantity: Number(qty),
      })
      onSold(updated)
      onClose()
    } catch (e) {
      setError("No se pudo registrar la venta")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="modal show d-block"
      style={{ zIndex: 1060 }}
      tabIndex="-1"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sellTitle"
    >
      <div className="modal-dialog">
        <div className="modal-content">
          <form onSubmit={handleSell}>
            <div className="modal-header">
              <h5 className="modal-title" id="sellTitle">
                Vender: {product?.nombre}
              </h5>
              <button type="button" className="btn-close" aria-label="Cerrar" onClick={onClose}></button>
            </div>
            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label">Cantidad</label>
                <input
                  type="number"
                  className="form-control"
                  min="1"
                  max={product.stock}
                  value={qty}
                  onChange={(e) => setQty(e.target.value)}
                  required
                />
              </div>
              {error && <div className="alert alert-danger">{error}</div>}
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" type="button" onClick={onClose} disabled={loading}>
                Cancelar
              </button>
              <button className="btn btn-primary" type="submit" disabled={loading}>
                {loading ? "Guardando..." : "Confirmar venta"}
              </button>
            </div>
          </form>
        </div>
      </div>
      <div className="modal-backdrop fade show" style={{ zIndex: 1050 }}></div>
    </div>
  )
}
