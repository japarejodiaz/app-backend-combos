import { ComboSale } from '../entities/combo-sale.entity';
import { ComboSaleListResponseDto } from '../../../interface/http/combo-sale/dto/combo-sale-list-response.dto';
import  { ComboSaleListItem } from '../entities/combo-sale-list-item.entity';


export abstract class ComboSaleRepository {
  abstract create(comboSale: ComboSale): Promise<ComboSale>;

  abstract findById(id: string): Promise<ComboSale | null>;

  abstract update(comboSale: ComboSale): Promise<ComboSale>;

  abstract findByCompanyAndId(
    companyId: string,
    id: string,
  ): Promise<ComboSale | null>;

  abstract findByOrderId(orderId: string): Promise<ComboSale[]>;

  abstract countOpenSales(companyId: string): Promise<number>;

  abstract findOpenSales(companyId: string): Promise<ComboSale[]>;

  abstract findActiveSalesForDashboard(companyId: string): Promise<any[]>;

  abstract findSales(
    companyId: string,
    filters: {
      status?: string;
      saleType?: 'DIRECT' | 'ORDER';
      comboId?: string;
    },
  ): Promise<ComboSaleListItem[]>;

  abstract findSaleDetail(
    companyId: string,
    saleId: string,
  ): Promise<ComboSaleListItem | null>;
}