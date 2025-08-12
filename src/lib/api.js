//const base = "http://localhost:7001"
const base = "https://empresas-ciesa-api-production.up.railway.app"

export async function apiGet(path) {
  const res = await fetch(`${base}${path}`)
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}
export async function apiJson(path, method, body) {
  const res = await fetch(`${base}${path}`, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}
export async function apiForm(path, formData) {
  const res = await fetch(`${base}${path}`, {
    method: "POST",
    body: formData,
  })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}
