// src/lib/calc.ts
import dayjs from 'dayjs';
import { ContractItem } from './types';

export type Status =
  | 'active'
  | 'main_last_day'
  | 'grace_1'
  | 'grace_last_day'
  | 'expired'
  | 'not_started';

const MAIN_TERM = 15;
const GRACE_DAYS = 2;

export function diffDaysInclusive(fromISO: string, toISO: string): number {
  const from = dayjs(fromISO).startOf('day');
  const to = dayjs(toISO).startOf('day');
  return to.diff(from, 'day') + 1;
}

export function addDaysISO(fromISO: string, d: number) {
  return dayjs(fromISO).add(d, 'day').format('YYYY-MM-DD');
}

export function formatDateISO(iso: string) {
  return dayjs(iso).format('DD.MM.YYYY');
}

export function kzt(n: number) {
  return new Intl.NumberFormat('ru-RU').format(Math.round(n)) + ' тг';
}

/**
 * Правила начисления:
 * - День 1: 5% на principal
 * - Дни 2..15: +0.8% за каждый следующий день
 * - В гарантийные дни проценты НЕ капают
 * - После 15 дней процент «замораживается»
 */
export function accruedPercent(todayISO: string, item: ContractItem) {
  const mainTerm = item.termDays ?? MAIN_TERM;
  const days = Math.max(0, diffDaysInclusive(item.startDate, todayISO));
  if (days <= 0) return 0;

  const d = Math.min(days, mainTerm);
  if (d <= 0) return 0;
  if (d === 1) return 5; // 1-й день = 5%
  return 5 + (d - 1) * 0.8; // дальше по 0.8% в день
}

export function amountWithInterest(todayISO: string, item: ContractItem) {
  const pct = accruedPercent(todayISO, item);
  return item.principal * (1 + pct / 100);
}

export function status(todayISO: string, item: ContractItem): Status {
  const mainTerm = item.termDays ?? MAIN_TERM;
  const days = diffDaysInclusive(item.startDate, todayISO);

  if (days <= 0) return 'not_started';
  if (days < mainTerm) return 'active';
  if (days === mainTerm) return 'main_last_day';
  if (days === mainTerm + 1) return 'grace_1';
  if (days === mainTerm + 2) return 'grace_last_day';
  return 'expired';
}

export function ranges(item: ContractItem) {
  const mainEndISO = addDaysISO(item.startDate, (item.termDays ?? MAIN_TERM) - 1); // включительно
  const graceEndISO = addDaysISO(item.startDate, (item.termDays ?? MAIN_TERM) + GRACE_DAYS - 1);
  return { mainEndISO, graceEndISO };
}

export function statusLabel(todayISO: string, item: ContractItem) {
  const st = status(todayISO, item);
  const { mainEndISO, graceEndISO } = ranges(item);
  switch (st) {
    case 'active':
      return `Идёт основной срок (до ${formatDateISO(mainEndISO)})`;
    case 'main_last_day':
      return `Последний день основного срока (15-й). Далее 2 гарантийных дня без процентов.`;
    case 'grace_1': {
      const left = 2;
      return `Гарантийный срок: осталось ${left} дня (до ${formatDateISO(
        graceEndISO
      )}), проценты не капают.`;
    }
    case 'grace_last_day':
      return `Последний день гарантийного срока (проценты не капают). До ${formatDateISO(
        graceEndISO
      )}.`;
    case 'expired':
      return `Гарантийный срок истёк ${formatDateISO(graceEndISO)}. Договор просрочен.`;
    default:
      return `Договор ещё не начался.`;
  }
}
