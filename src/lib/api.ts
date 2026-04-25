import { UpdateUserPayload, User } from "@/types/user";
import axios, { AxiosError, AxiosResponse } from "axios";

const BASE_URL = "https://jsonplaceholder.typicode.com";

export const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 8000,
});

apiClient.interceptors.response.use(
  (response) => response,

  (error: AxiosError) => {

    if (error.response) {
      const status = error.response.status;
      const serverMsg = (error.response.data as Record<string, string>)?.message;

      error.message = serverMsg
        ?? (status === 404 ? "Resource not found."
          : status === 500 ? "Server error. Please try again."
          : `HTTP ${status}: ${error.message}`);

    } else if (error.request) {
      error.message = "Network error. Check your connection.";
    }

    return Promise.reject(error);
  }
);

export async function getAllUsers(): Promise<User[]> {
  const res: AxiosResponse<User[]> = await apiClient.get("/users");
  return res.data;
}

export async function getUserById(id: number | string): Promise<User> {
  const res: AxiosResponse<User> = await apiClient.get(`/users/${id}`);
  return res.data;
}

export async function updateUser(
  id: number | string,
  payload: UpdateUserPayload
): Promise<User> {
  const res: AxiosResponse<User> = await apiClient.put(`/users/${id}`, payload);
  return res.data;
}

export async function deleteUser(id: number | string): Promise<void> {
  await apiClient.delete(`/users/${id}`);
}

export function getErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  return "An unexpected error occurred";
}