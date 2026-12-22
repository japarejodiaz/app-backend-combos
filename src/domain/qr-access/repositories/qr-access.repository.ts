import { QrAccess } from '../entities/qr-access.entity';

export abstract class QrAccessRepository {
  abstract create(access: QrAccess): Promise<QrAccess>;

  abstract findByTokenHash(tokenHash: string): Promise<QrAccess | null>;

  abstract findActiveByComboSaleId(
    companyId: string,
    comboSaleId: string,
  ): Promise<QrAccess | null>;

  abstract revoke(
    companyId: string,
    comboSaleId: string,
    revokedAt: Date,
  ): Promise<void>;

  abstract replaceActiveAccess(access: QrAccess): Promise<QrAccess>;
}
