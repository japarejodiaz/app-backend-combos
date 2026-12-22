import { Injectable, NotFoundException } from '@nestjs/common';

import { QrAccessRepository } from '../../../domain/qr-access/repositories/qr-access.repository';

import { ComboSaleRepository } from '../../../domain/combo-sale/repositories/combo-sale.repository';

@Injectable()
export class RevokeQrAccessUseCase {
  constructor(
    private readonly qrAccessRepository: QrAccessRepository,

    private readonly comboSaleRepository: ComboSaleRepository,
  ) {}

  async execute(companyId: string, comboSaleId: string): Promise<void> {
    // Verificar que la venta pertenece a la empresa.

    const sale = await this.comboSaleRepository.findByCompanyAndId(
      companyId,
      comboSaleId,
    );

    if (!sale) {
      throw new NotFoundException('Venta no encontrada');
    }

    // Verificar que existe un acceso activo.

    const access = await this.qrAccessRepository.findActiveByComboSaleId(
      companyId,
      comboSaleId,
    );

    if (!access) {
      throw new NotFoundException('No existe un acceso QR activo');
    }

    // Revocar el acceso.

    await this.qrAccessRepository.revoke(companyId, comboSaleId, new Date());
  }
}
