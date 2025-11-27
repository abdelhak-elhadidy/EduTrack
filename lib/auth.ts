import { jwtVerify, SignJWT } from "jose"

const secret = new TextEncoder().encode(process.env.JWT_SECRET || "your-secret-key-change-in-production")

export interface AuthPayload {
  userId: string
  email: string
  role: "admin" | "teacher" | "parent" | "student"
  schoolId: string
}

export async function signToken(payload: AuthPayload): Promise<string> {
  const token = await new SignJWT(payload).setProtectedHeader({ alg: "HS256" }).setExpirationTime("7d").sign(secret)
  return token
}

export async function verifyToken(token: string): Promise<AuthPayload | null> {
  try {
    const verified = await jwtVerify(token, secret)
    return verified.payload as AuthPayload
  } catch {
    return null
  }
}
