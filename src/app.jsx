"use client"

import { useMemo, useState } from "react"
import Dashboard from "./pages/dashboard.jsx"
import Products from "./pages/products.jsx"
import Providers from "./pages/providers.jsx"
import Upload from "./pages/upload.jsx"
import RightMenu from "./components/right-menu.jsx"

export default function App() {
  const [route, setRoute] = useState("dashboard")

  const content = useMemo(() => {
    switch (route) {
      case "dashboard":
        return <Dashboard />
      case "products":
        return <Products />
      case "providers":
        return <Providers />
      case "upload":
        return <Upload />
      default:
        return <Dashboard />
    }
  }, [route])

  return (
    <div className="container-fluid p-0">
      <header className="border-bottom p-3">
        <h1 className="h4 m-0">Sistema de Inventario</h1>
      </header>
      <main className="d-flex" style={{ minHeight: "calc(100vh - 64px)" }}>
        <div className="flex-grow-1 p-3">{content}</div>
        <aside className="border-start p-3" style={{ width: 280 }}>
          <RightMenu current={route} onNavigate={setRoute} />
        </aside>
      </main>
    </div>
  )
}
