import { describe, expect, it } from "vitest"
import {GET} from './route'

const BASE= "https://clarix-ai.onrender.com"

describe("Messages API TestCases", () => {

  it("Case 4 — No cookie", async () => {
    const res = await fetch(`${BASE}/api/messages?chatId=test`, {
          method: "GET",
        })
        expect(res.status).toBe(401);
  })
  


  it("Case 5 — Incorrect cookie", async () => {
    const res = await fetch(`${BASE}/api/messages?chatId=test`, {
      method: "GET",
      headers: { Cookie: "token=this-is-not-a-real-token" }

        })
        expect(res.status).toBe(401);
  })
  
  it("CASE 6: CORRECT TOKEN", async () => {
     const loginRes = await fetch(`${BASE}/api/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "sakshi02feb+test@gmail.com", password: "Monday1234" }),
     })
    const setCookie = loginRes.headers.get("set-cookie");
const token = setCookie?.match(/token=([^;]+)/)?.[1];
     const res = await fetch(`${BASE}/api/messages?chatId=test`, {
  headers: { Cookie: `token=${token}` },
});
expect(res.status).toBe(200);

  })
  })
  