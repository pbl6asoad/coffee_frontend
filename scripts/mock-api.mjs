import { createServer } from 'node:http'

const port = Number(process.env.MOCK_API_PORT ?? '3031')
const scenario = process.env.MOCK_API_SCENARIO ?? 'success'
const cafes = [
  { id: 1, name: 'Учебная кофейня А' },
  { id: 2, name: 'Учебная кофейня Б' },
]

function sendJson(response, status, value) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' })
  response.end(JSON.stringify(value))
}

const server = createServer((request, response) => {
  if (request.method !== 'GET' || request.url !== '/cafes') {
    return sendJson(response, 404, { message: 'Маршрут не найден' })
  }

  if (scenario === 'error') {
    return sendJson(response, 500, { message: 'Учебная ошибка API' })
  }

  sendJson(response, 200, scenario === 'empty' ? [] : cafes)
})

server.listen(port, '127.0.0.1', () => {
  console.log(`Offline API ready at http://127.0.0.1:${port}/cafes (${scenario})`)
})
