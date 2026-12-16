import {
  Body,
  Controller,
  Post,
  UnauthorizedException,
} from "@nestjs/common"

import { UsersService } from "./users.service.js"
import { EmailService } from "../email/email.service.js"

@Controller("users")
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private readonly emailService: EmailService,
  ) {}

  @Post("register")
  async register(
    @Body()
    userData: {
      name: string
      email: string
      phone: string
      password: string
      role?: string
    },
  ) {
    const user = await this.usersService.createUser(
      userData,
    )

    try {
      await this.emailService.sendWelcomeEmail(
        user.name,
        user.email,
        user.role,
      )

      console.log(
        `Welcome email sent to ${user.email}`,
      )
    } catch (error) {
      console.error(
        "User created, but welcome email could not be sent:",
        error,
      )
    }

    return {
      message: "Account created successfully",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        status: user.status,
      },
    }
  }

  @Post("login")
  async login(
    @Body()
    loginData: {
      email: string
      password: string
    },
  ) {
    try {
      const user = await this.usersService.loginUser(
        loginData.email,
        loginData.password,
      )

      return {
        message: "Login successful",
        user,
      }
    } catch (error) {
      throw new UnauthorizedException(
        "Invalid email or password",
      )
    }
  }
}