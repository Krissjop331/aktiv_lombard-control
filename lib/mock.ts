// src/lib/mock.ts
import { Client } from './types';

export const clients: Client[] = [
  {
    iin: '990101300123',
    fullName: 'Иванов Иван Иванович',
    items: [
      {
        contractNumber: 'A-001',
        itemName: 'Смартфон Xiaomi Redmi Note 12',
        principal: 12000,
        startDate: '2025-10-29', // сегодня 2025-11-11 → 14-й день
      },
      {
        contractNumber: 'A-002',
        itemName: 'Ноутбук ASUS VivoBook',
        principal: 50000,
        startDate: '2025-11-01', // 11-й день
      },
    ],
  },
  {
    iin: '000101500456',
    fullName: 'Петрова Айсулу Нурлановна',
    items: [
      {
        contractNumber: 'B-010',
        itemName: 'Золотое кольцо 585',
        principal: 80000,
        startDate: '2025-10-27', // 16-й день → 1-й гарантийный
      },
    ],
  },
  {
    iin: '910404400999',
    fullName: 'Сергеев Тимур Алексеевич',
    items: [
      {
        contractNumber: 'C-777',
        itemName: 'Телевизор Samsung 55"',
        principal: 150000,
        startDate: '2025-10-20', // просрочен: прошло 23 дня
      },
    ],
  },
];
