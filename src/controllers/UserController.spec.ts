import { Request } from 'express'
import { makeMockResponse } from '../__mocks__/mockResponse.mock'
import { UserService } from '../services/UserService'
import { UserController } from './UserController'

const requestWith = (body: unknown = {}, params: Record<string, string> = {}) =>
    ({ body, params } as Request)

describe('UserController', () => {
    let service: jest.Mocked<Pick<UserService, 'createUser' | 'getAllUsers' | 'deleteUser'>>
    let controller: UserController

    beforeEach(() => {
        service = {
            createUser: jest.fn(),
            getAllUsers: jest.fn(),
            deleteUser: jest.fn()
        }
        controller = new UserController(service as unknown as UserService)
    })

    it('cria um usuário com nome e email', () => {
        const response = makeMockResponse()
        controller.createUser(requestWith({ name: 'Nath', email: 'nath@test.com' }), response)

        expect(service.createUser).toHaveBeenCalledWith('Nath', 'nath@test.com')
        expect(response.state.status).toBe(201)
    })

    it.each([{}, { name: '' }, { name: '  ', email: 'nath@test.com' }])(
        'retorna erro quando o nome não é informado', body => {
            const response = makeMockResponse()
            controller.createUser(requestWith(body), response)

            expect(response.state.status).toBe(400)
            expect(response.state.json).toEqual({ message: 'Bad request! Name obrigatório' })
            expect(service.createUser).not.toHaveBeenCalled()
        }
    )

    it.each([
        { name: 'Nath' },
        { name: 'Nath', email: '' },
        { name: 'Nath', email: '  ' }
    ])('retorna erro quando o email não é informado', body => {
        const response = makeMockResponse()
        controller.createUser(requestWith(body), response)

        expect(response.state.status).toBe(400)
        expect(response.state.json).toEqual({ message: 'Bad request! Email obrigatório' })
        expect(service.createUser).not.toHaveBeenCalled()
    })

    it('consulta todos os usuários pelo serviço', () => {
        const users = [{ name: 'Joana', email: 'joana@dio.com' }]
        service.getAllUsers.mockReturnValue(users)
        const response = makeMockResponse()

        controller.getAllUsers(requestWith(), response)

        expect(service.getAllUsers).toHaveBeenCalledTimes(1)
        expect(response.state.status).toBe(200)
        expect(response.state.json).toEqual(users)
    })

    it('remove um usuário pelo email', () => {
        service.deleteUser.mockReturnValue(true)
        const response = makeMockResponse()
        controller.deleteUser(requestWith({}, { email: 'nath@test.com' }), response)

        expect(service.deleteUser).toHaveBeenCalledWith('nath@test.com')
        expect(response.state.status).toBe(200)
    })

    it('retorna 404 quando o usuário não existe', () => {
        service.deleteUser.mockReturnValue(false)
        const response = makeMockResponse()
        controller.deleteUser(requestWith({}, { email: 'naoexiste@test.com' }), response)

        expect(response.state.status).toBe(404)
    })

    it('retorna 400 quando o email para exclusão está vazio', () => {
        const response = makeMockResponse()
        controller.deleteUser(requestWith({}, { email: '' }), response)

        expect(response.state.status).toBe(400)
        expect(service.deleteUser).not.toHaveBeenCalled()
    })
})
