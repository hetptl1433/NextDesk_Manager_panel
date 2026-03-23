import { apiRequest } from "@/lib/api/client";

export type LoginPayload = {
  email: string;
  password: string;
};

export type AuthSession = {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
};

export async function loginManager(payload: LoginPayload): Promise<AuthSession> {
  return apiRequest<AuthSession>("/auth/login", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}
