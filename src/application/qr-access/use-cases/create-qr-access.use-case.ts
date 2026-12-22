import { Injectable } from '@nestjs/common';

import { randomUUID } from 'node:crypto';

import { QrAccess } from '../../../domain/qr-access/entities/qr-access.entity';

import { QrAccessRepository } from '../../../domain/qr-access/repositories/qr-access.repository';

import { GenerateQrTokenService } from '../../../infrastructure/security/services/generate-qr-token.service';

export interface CreateQrAccessResult {
  qrAccessId: string;
  comboSaleId: string;
  token: string;
  createdAt: Date;
  expiresAt: Date | null;
}

@Injectable()
export class CreateQrAccessUseCase {
  constructor(
    private readonly qrAccessRepository: QrAccessRepository,

    private readonly tokenService: GenerateQrTokenService,
  ) {}

  async execute(
    companyId: string,
    comboSaleId: string,
  ): Promise<CreateQrAccessResult> {
    // 1. Generar token y hash.

    const { token, tokenHash } = this.tokenService.generate();

    // 2. Crear entidad de dominio.

    const access = new QrAccess(
      randomUUID(),
      companyId,
      comboSaleId,
      tokenHash,
      true,
      new Date(),
      null,
      null,
    );

    // 3. Persistir mediante transacción.

    const saved = await this.qrAccessRepository.replaceActiveAccess(access);

    // 4. Devolver el token original
    // únicamente durante la emisión.

    return {
      qrAccessId: saved.id,
      comboSaleId: saved.comboSaleId,
      token,
      createdAt: saved.createdAt,
      expiresAt: saved.expiresAt,
    };
  }
}
