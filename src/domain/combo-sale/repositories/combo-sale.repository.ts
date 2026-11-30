import { ComboSale } from '../entities/combo-sale.entity';

export abstract class ComboSaleRepository {

    abstract create(
        comboSale: ComboSale,
    ): Promise<ComboSale>;

    abstract findById(
        id: string,
    ): Promise<ComboSale | null>;

    abstract update(
      comboSale: ComboSale,
    ): Promise<ComboSale>;

    abstract findByCompanyAndId(
      companyId: string,
      id: string,
    ): Promise<ComboSale | null>;

    abstract findByOrderId(
      orderId: string,
    ): Promise<ComboSale[]>;

    abstract countOpenSales(
      companyId: string,
    ): Promise<number>;

    abstract findOpenSales(
      companyId: string,
    ): Promise<ComboSale[]>;

}