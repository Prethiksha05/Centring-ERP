import { Injectable } from "@nestjs/common"
import { InjectRepository } from "@nestjs/typeorm"
import { Repository } from "typeorm"
import * as bcrypt from "bcrypt"

import { User } from "./entities/user.entity.js"

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async createUser(userData: {
    name: string
    email: string
    phone: string
    password: string
    role?: string
  }) {
    const hashedPassword = await bcrypt.hash(
      userData.password,
      10,
    )

    const user = this.userRepository.create({
      name: userData.name,
      email: userData.email,
      phone: userData.phone,
      password: hashedPassword,
      role: userData.role || "User",
      status: "active",
    })

    return this.userRepository.save(user)
  }

  async findByEmail(email: string) {
    return this.userRepository.findOne({
      where: {
        email,
      },
    })
  }

  async loginUser(email: string, password: string) {
    const user = await this.findByEmail(email)

    if (!user) {
      throw new Error("Invalid email or password")
    }

    const passwordMatch = await bcrypt.compare(
      password,
      user.password,
    )

    if (!passwordMatch) {
      throw new Error("Invalid email or password")
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      status: user.status,
    }
  }
}