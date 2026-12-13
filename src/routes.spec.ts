import express from 'express'
import { Server } from 'http'
import { router } from './routes'

let server: Server
let baseUrl: string
const email = 'rota-teste@dio.com'

beforeAll(() => {
    const app = express()
    app.use(express.json())
    app.use(router)
    server = app.listen(0)
    const address = server.address()
    if (!address || typeof address === 'string') throw new Error('Servidor de teste sem porta')
    baseUrl = `http://127.0.0.1:${address.port}`
})

afterAll(async () => {
    await new Promise<void>((resolve, reject) => {
        server.close(error => error ? reject(error) : resolve())
    })
})

it('DELETE /user/:email exclui o usuário criado e retorna 404 na segunda tentativa', async () => {
    const created = await fetch(`${baseUrl}/user`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: 'Teste', email })
    })
    expect(created.status).toBe(201)

    const deleted = await fetch(`${baseUrl}/user/${encodeURIComponent(email)}`, { method: 'DELETE' })
    expect(deleted.status).toBe(200)

    const users = await fetch(`${baseUrl}/user`).then(response => response.json())
    expect(users).not.toContainEqual({ name: 'Teste', email })

    const missing = await fetch(`${baseUrl}/user/${encodeURIComponent(email)}`, { method: 'DELETE' })
    expect(missing.status).toBe(404)
})
