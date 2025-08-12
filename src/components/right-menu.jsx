"use client"

export default function RightMenu({ current, onNavigate }) {
  const Item = ({ id, label }) => (
    <button
      className={`btn w-100 text-start mb-2 ${current === id ? "btn-dark" : "btn-outline-dark"}`}
      onClick={() => onNavigate(id)}
    >
      {label}
    </button>
  )

  return (
    <nav aria-label="Menú lateral derecho">
      <Item id="dashboard" label="Dashboard" />
      <Item id="products" label="Productos" />
      {/*<Item id="providers" label="Proveedores" />*/}
      <Item id="upload" label="Cargar Excel" />
    </nav>
  )
}
