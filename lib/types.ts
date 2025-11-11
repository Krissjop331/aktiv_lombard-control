// src/lib/types.ts
export type ContractItem = {
  contractNumber: string; // № договора
  itemName: string; // Наименование товара
  principal: number; // Сумма выдачи (на руки), тг
  startDate: string; // Дата оформления (YYYY-MM-DD)
  termDays?: number; // Основной срок (по умолчанию 15)
};

export type Client = {
  iin: string;
  fullName: string; // ФИО
  items: ContractItem[];
};
