import { expect, test } from '@playwright/test'

test('renders the app and proxies the public cafe list to the offline API', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Клиентский интерфейс')
  await expect(page.getByRole('list', { name: 'Кофейни' }).getByRole('listitem'))
    .toHaveText(['Учебная кофейня А', 'Учебная кофейня Б'])

  const response = await page.request.get('/api/cafes')
  expect(response.ok()).toBe(true)
  expect(await response.json()).toEqual([
    { id: 1, name: 'Учебная кофейня А' },
    { id: 2, name: 'Учебная кофейня Б' },
  ])
})
