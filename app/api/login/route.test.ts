import { describe, expect, it } from "vitest"
import {POST} from './route'

const BASE= "https://clarix-ai.onrender.com"

describe("Login TestCase", () => {
  it("Case 1 — Correct login", async () => {
    
    const res = await fetch(`${BASE}/api/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "sakshi02feb+test@gmail.com", password: "Monday1234" }),
    })
    expect(res.status).toBe(200);
  })

  it("Case 2 — Wrong password", async () => {
    const res = await fetch(`${BASE}/api/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "sakshi02feb+test@gmail.com", password: "Monday!1234" }),
    })
    expect(res.status).toBe(401);
  })


   it("Case 3 — Unknown email", async () => {
    const res = await fetch(`${BASE}/api/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "sakshi02feb+test2@gmail.com", password: "Monday1234" }),
    })
    expect(res.status).toBe(404);
  })
})