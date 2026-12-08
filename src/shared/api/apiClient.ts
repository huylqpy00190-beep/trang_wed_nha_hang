import { TemplateId } from '../models';
import { ServiceResult, TransportMode } from './contracts';

/**
 * Unified Single-Backend Transport Client.
 * - Quy tắc 4: Tuyệt đối KHÔNG tạo Mock HTTP / Fake API giả mạo Backend.
 * - Khi biến môi trường VITE_API_BASE_URL được cấu hình tới 1 Backend thật,
 *   client sẽ gửi HTTP request chuẩn kèm header phân vùng `X-Restaurant-Template`.
 * - Khi chưa kết nối máy chủ Backend, hệ thống báo rõ chế độ `'local-storage'`
 *   để tầng `shared/services` đọc/ghi trực tiếp trên Unified Web Storage Schema.
 */
export function getConfiguredApiBaseUrl(): string {
  const raw = import.meta.env?.VITE_API_BASE_URL;
  return typeof raw === 'string' ? raw.trim().replace(/\/+$/, '') : '';
}

export function getTransportMode(): TransportMode {
  return getConfiguredApiBaseUrl() ? 'http-backend' : 'local-storage';
}

export async function requestSharedBackend<T>(
  endpointPath: string,
  options: {
    method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
    templateId?: TemplateId;
    authToken?: string;
    body?: unknown;
  } = {}
): Promise<ServiceResult<T>> {
  const baseUrl = getConfiguredApiBaseUrl();
  if (!baseUrl) {
    return {
      ok: false,
      error: 'ERR_NO_BACKEND_CONFIGURED: Chưa cấu hình VITE_API_BASE_URL tới máy chủ Backend.',
    };
  }

  const headers: Record<string, string> = {
    Accept: 'application/json',
  };
  if (options.templateId) {
    headers['X-Restaurant-Template'] = options.templateId;
  }
  if (options.authToken) {
    headers.Authorization = `Bearer ${options.authToken}`;
  }
  if (options.body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }

  try {
    const res = await fetch(`${baseUrl}${endpointPath}`, {
      method: options.method ?? 'GET',
      headers,
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    });
    const payload = await res.json().catch(() => null);
    if (!res.ok) {
      return {
        ok: false,
        error:
          (payload && typeof payload.message === 'string' && payload.message) ||
          `HTTP ${res.status}: Yêu cầu tới máy chủ thất bại.`,
      };
    }
    return { ok: true, data: payload as T };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Lỗi kết nối mạng tới Backend.',
    };
  }
}
