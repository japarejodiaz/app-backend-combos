import { Injectable, NotFoundException } from '@nestjs/common';

import { QrAccessRepository } from '../../../domain/qr-access/repositories/qr-access.repository';

import { ComboSaleRepository } from '../../../domain/combo-sale/repositories/combo-sale.repository';

import { GenerateQrTokenService } from '../../../infrastructure/security/services/generate-qr-token.service';

export interface PublicConsumptionResult {
  comboName: string;
  totalUnits: number;
  deliveredUnits: number;
  pendingUnits: number;
  status: string;
}

@Injectable()
export class GetPublicConsumptionUseCase {
  constructor(
    private readonly qrAccessRepository: QrAccessRepository,

    private readonly comboSaleRepository: ComboSaleRepository,

    private readonly tokenService: GenerateQrTokenService,
  ) {}

  async execute(token: string): Promise<PublicConsumptionResult> {
    // Validar formato del token.

    if (!/^[A-Za-z0-9_-]{43}$/.test(token)) {
      throw new NotFoundException('Acceso QR no disponible');
    }

    // Calcular SHA-256.

    const tokenHash = this.tokenService.hash(token);

    // Buscar acceso QR.

    const access = await this.qrAccessRepository.findByTokenHash(tokenHash);

    // Validar existencia y vigencia.

    if (!access || !access.isValid()) {
      throw new NotFoundException('Acceso QR no disponible');
    }

    // Consultar venta respetando empresa.

    const sale = await this.comboSaleRepository.findSaleDetail(
      access.companyId,
      access.comboSaleId,
    );

    if (!sale) {
      throw new NotFoundException('Acceso QR no disponible');
    }

    // Devolver únicamente información pública.

    return {
      comboName: sale.comboName,
      totalUnits: sale.totalUnits,
      deliveredUnits: sale.deliveredUnits,
      pendingUnits: sale.pendingUnits,
      status: sale.status,
    };
  }
}
