import { Request, Response } from 'express'
import { UserService } from '../services/UserService'

export class UserController {
    userService: UserService

    constructor(
        userService = new UserService()
    ){
        this.userService = userService
    }

    createUser = (request: Request, response: Response): Response => {
        const { name, email } = request.body || {}

        if (typeof name !== 'string' || !name.trim()) {
            return response.status(400).json({ message: 'Bad request! Name obrigatório'})
        }

        if (typeof email !== 'string' || !email.trim()) {
            return response.status(400).json({ message: 'Bad request! Email obrigatório'})
        }

        this.userService.createUser(name, email)
        return response.status(201).json({ message: 'Usuário criado'})
    }

    getAllUsers = (request: Request, response: Response) => {
        const users = this.userService.getAllUsers()
        return response.status(200).json( users )
    }

    deleteUser = (request: Request, response: Response): Response => {
        const { email } = request.params

        if (!email || !email.trim()) {
            return response.status(400).json({ message: 'Bad request! Email obrigatório' })
        }

        if (!this.userService.deleteUser(email)) {
            return response.status(404).json({ message: 'Usuário não encontrado' })
        }

        return response.status(200).json({ message: 'Usuário deletado' })
    }
}
