import { Injectable } from "@nestjs/common"
import { InjectRepository } from "@nestjs/typeorm"
import { Repository } from "typeorm"
import { Setting } from "./entities/setting.entity.js"

@Injectable()
export class SettingsService {
  constructor(
    @InjectRepository(Setting)
    private readonly settingsRepository: Repository<Setting>,
  ) {}

  async getSettings() {
    let settings = await this.settingsRepository.findOne({
      where: { id: 1 },
    })

    if (!settings) {
      settings = this.settingsRepository.create({
        id: 1,
        companyName: "CENTRING ERP",
        currency: "INR",
        timezone: "Asia/Kolkata",
        dateFormat: "DD/MM/YYYY",
        measurementUnit: "metric",
      })

      settings = await this.settingsRepository.save(settings)
    }

    return settings
  }

  async updateSettings(data: Partial<Setting>) {
    const settings = await this.getSettings()

    Object.assign(settings, data)

    return this.settingsRepository.save(settings)
  }
}