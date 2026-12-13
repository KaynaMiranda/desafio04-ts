import { User, UserService } from './UserService'

describe('UserService', () => {
    let users: User[]
    let service: UserService

    beforeEach(() => {
        users = [{ name: 'Joana', email: 'joana@dio.com' }]
        service = new UserService(users)
    })

    it('adiciona um usuário ao banco', () => {
        service.createUser('Nath', 'nath@test.com')
        expect(users).toEqual([
            { name: 'Joana', email: 'joana@dio.com' },
            { name: 'Nath', email: 'nath@test.com' }
        ])
    })

    it('lista todos os usuários', () => {
        expect(service.getAllUsers()).toEqual(users)
    })

    it('remove apenas o usuário do email informado', () => {
        users.push({ name: 'Nath', email: 'nath@test.com' })

        expect(service.deleteUser('nath@test.com')).toBe(true)
        expect(users).toEqual([{ name: 'Joana', email: 'joana@dio.com' }])
    })

    it('não altera a lista quando o email não existe', () => {
        expect(service.deleteUser('ausente@test.com')).toBe(false)
        expect(users).toEqual([{ name: 'Joana', email: 'joana@dio.com' }])
    })
})
