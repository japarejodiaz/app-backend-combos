export class QrAccess {
  constructor(
    public readonly id: string,
    public readonly companyId: string,
    public readonly comboSaleId: string,
    public readonly tokenHash: string,
    public active: boolean,
    public readonly createdAt: Date,
    public readonly expiresAt: Date | null,
    public revokedAt: Date | null,
  ) {}

  isValid(now: Date = new Date()): boolean {
    if (!this.active) {
      return false;
    }

    if (this.revokedAt !== null) {
      return false;
    }

    if (this.expiresAt !== null && this.expiresAt <= now) {
      return false;
    }

    return true;
  }

  revoke(now: Date = new Date()): void {
    if (!this.active) {
      return;
    }

    this.active = false;
    this.revokedAt = now;
  }
}
