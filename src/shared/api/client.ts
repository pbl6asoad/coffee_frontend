export class HttpError extends Error {
  constructor(
    public readonly status: number,
    public readonly path: string,
  ) {
    super(`GET ${path} failed with HTTP ${status}`)
    this.name = 'HttpError'
  }
}

export async function getJson<T>(path: `/${string}`, signal?: AbortSignal): Promise<T> {
  const baseUrl = import.meta.env.VITE_API_BASE_URL?.trim().replace(/\/+$/, '') || '/api'
  const response = await fetch(`${baseUrl}${path}`, {
    headers: { Accept: 'application/json' },
    credentials: 'omit',
    signal,
  })

  // fetch resolves on HTTP errors. Vue Query receives an error when queryFn throws.
  if (!response.ok) {
    throw new HttpError(response.status, path)
  }

  // Use a generated response type at the call site. The type is checked at compile time.
  return response.json() as Promise<T>
}
