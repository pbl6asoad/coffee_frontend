import { afterEach, expect, test, vi } from 'vitest'
import { getJson, HttpError } from '../../src/shared/api/client'
import type { paths } from '../../src/shared/api/schema'

type Cafes = paths['/cafes']['get']['responses'][200]['content']['application/json']

afterEach(() => {
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
})

test('joins the configured API prefix and forwards the query signal', async () => {
  vi.stubEnv('VITE_API_BASE_URL', 'https://api.example.test/v1/')
  const cafes: Cafes = [{ id: 1, name: 'Учебная кофейня А' }]
  const fetchMock = vi.fn().mockResolvedValue(Response.json(cafes))
  vi.stubGlobal('fetch', fetchMock)
  const { signal } = new AbortController()

  await expect(getJson<Cafes>('/cafes', signal)).resolves.toEqual(cafes)
  expect(fetchMock).toHaveBeenCalledWith('https://api.example.test/v1/cafes', {
    headers: { Accept: 'application/json' },
    credentials: 'omit',
    signal,
  })
})

test('rejects on a non-success HTTP response and keeps its status', async () => {
  vi.stubEnv('VITE_API_BASE_URL', '')
  const fetchMock = vi.fn().mockResolvedValue(Response.json({}, { status: 503 }))
  vi.stubGlobal('fetch', fetchMock)

  const request = getJson<Cafes>('/cafes')
  await expect(request).rejects.toBeInstanceOf(HttpError)
  await expect(request).rejects.toMatchObject({ status: 503, path: '/cafes' })
  expect(fetchMock).toHaveBeenCalledWith('/api/cafes', expect.any(Object))
})
