import { NextResponse } from "next/server";

type ApiResponse<T> = {
  endpoint: string;
  message: string;
  status: number;
  data?: T | null;
  errors?: unknown;
};

export function apiResponse<T>({
  endpoint,
  message,
  status,
  data,
  errors,
}: ApiResponse<T>) {
  return NextResponse.json({
    endpoint,
    message,
    status,
    data: data ?? null,
    ...(errors !== undefined && { errors }),
  });
}

export function successResponse<T>({
  endpoint,
  message,
  status = 200,
  data,
}: Omit<ApiResponse<T>, "errors">) {
  return apiResponse<T>({
    endpoint,
    message,
    status,
    data,
  });
}

export function errorResponse<T>({
  endpoint,
  message,
  status = 500,
  errors,
}: Omit<ApiResponse<T>, "data">) {
  return apiResponse<T>({
    endpoint,
    message,
    status,
    errors,
  });
}
