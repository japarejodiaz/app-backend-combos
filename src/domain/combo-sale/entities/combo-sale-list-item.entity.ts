export class ComboSaleListItem {
  id: string;
  companyId: string;
  comboId: string;
  comboCode: string;
  comboName: string;
  totalUnits: number;
  deliveredUnits: number;
  pendingUnits: number;
  status: string;
  saleType: 'DIRECT' | 'ORDER';
  orderId: string | null;
  orderNumber: string | null;
  tableCode: string | null;
}
