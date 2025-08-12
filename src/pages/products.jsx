"use client"

import { useEffect, useState } from "react"
import { apiGet } from "../lib/api.js"
import ProductTable from "../components/product-table.jsx"

export default function Products() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  async function load() {
    setLoading(true)
    const data = await apiGet("/api/productos")
    console.log(data)
    setItems(data.data)
    setLoading(false)
  }

  useEffect(() => {
    load()
  }, [])

  return (
    <div>
      <div className="d-flex align-items-center mb-3">
        <h2 className="h5 m-0">Productos</h2>
      </div>
      {loading ? <div>Cargando...</div> : <ProductTable items={items} onRefresh={load} />}
    </div>
  )
}
