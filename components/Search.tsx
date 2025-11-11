'use client';

import { useMemo, useState } from 'react';
import {
  Alert,
  Box,
  Card,
  CardContent,
  Chip,
  Container,
  Stack,
  TextField,
  Typography,
  Divider,
} from '@mui/material';
import dayjs from 'dayjs';
import { clients } from '@/lib/mock';
import { Client, ContractItem } from '@/lib/types';
import {
  amountWithInterest,
  accruedPercent,
  formatDateISO,
  ranges,
  status,
  statusLabel,
  kzt,
  diffDaysInclusive,
} from '@/lib/calc';

const TODAY = dayjs().format('YYYY-MM-DD');

function matches(q: string, client: Client, item: ContractItem) {
  const s = q.trim().toLowerCase();
  if (!s) return false; // без запроса ничего не показываем
  return (
    client.iin.toLowerCase() === s || // точное совпадение ИИН
    item.contractNumber.toLowerCase() === s || // точное совпадение № договора
    client.fullName.toLowerCase().includes(s) // вхождение ФИО
  );
}

export default function Search() {
  const [query, setQuery] = useState('');
  const hasQuery = query.trim().length > 0;

  const results = useMemo(() => {
    if (!hasQuery) return [];
    const out: Array<{ client: Client; item: ContractItem }> = [];
    for (const c of clients) {
      for (const it of c.items) {
        if (matches(query, c, it)) out.push({ client: c, item: it });
      }
    }
    return out;
  }, [query, hasQuery]);

  return (
    <Container maxWidth="lg" id="search" sx={{ py: 5 }}>
      <Stack spacing={3}>
        <Box>
          <Typography variant="h4" fontWeight={800} id="home">
            Найдите свой товар
          </Typography>
          <Typography variant="body1" sx={{ opacity: 0.8 }}>
            Введите <b>ИИН</b>, <b>№ договора</b> или <b>ФИО</b>.
          </Typography>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 2 }}>
            <TextField
              fullWidth
              placeholder="Например: 990101300123  |  A-001  |  Иванов Иван Иванович"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              InputProps={{ sx: { bgcolor: 'rgba(255,255,255,0.04)', fontSize: 18, height: 56 } }}
            />
          </Stack>
        </Box>

        {/* Контакты рядом */}
        <Alert
          severity="info"
          variant="outlined"
          sx={{ borderColor: 'primary.main', color: 'primary.main' }}
        >
          Вопросы? Позвоните: <b>+7 (777) 000-00-00</b> • Ежедневно 9:00—20:00
        </Alert>

        <Divider />

        {!hasQuery ? (
          <Alert severity="warning" variant="outlined">
            Введите свой <b>ИИН</b> или <b>номер договора</b>, либо <b>ФИО</b>, чтобы увидеть
            товары.
          </Alert>
        ) : results.length === 0 ? (
          <Alert severity="warning" variant="outlined">
            Ничего не найдено. Проверьте правильность ввода № договора, ИИН или ФИО.
          </Alert>
        ) : (
          <Stack spacing={2}>
            {results.map(({ client, item }) => {
              const st = status(TODAY, item);
              const P = accruedPercent(TODAY, item);
              const total = amountWithInterest(TODAY, item);
              const { mainEndISO } = ranges(item);

              // метка «дня» и пояснение к сегодняшней дате
              const mainTerm = item.termDays ?? 15;
              const graceDays = 2;
              const days = Math.max(0, diffDaysInclusive(item.startDate, TODAY));
              let todayExplain = '';
              if (st === 'active') {
                todayExplain = `${Math.min(days, mainTerm)}-й день из ${mainTerm} (основной срок)`;
              } else if (st === 'main_last_day') {
                todayExplain = `${mainTerm}-й день (последний день основного срока)`;
              } else if (st === 'grace_1') {
                todayExplain = `Гарантийный срок: 1 из ${graceDays} дней (без процентов)`;
              } else if (st === 'grace_last_day') {
                todayExplain = `Гарантийный срок: ${graceDays} из ${graceDays} дней (последний день, без процентов)`;
              } else if (st === 'expired') {
                const overdue = days - (mainTerm + graceDays);
                todayExplain = `Просрочено на ${overdue} дн. после гарантийного срока`;
              } else {
                todayExplain = `Договор ещё не начался`;
              }

              const showWarn =
                st === 'main_last_day' ||
                st === 'grace_1' ||
                st === 'grace_last_day' ||
                st === 'expired';

              const badge =
                st === 'main_last_day'
                  ? 'Последний день основного срока'
                  : st === 'grace_1'
                  ? 'Гарантийный срок (осталось 2 дня)'
                  : st === 'grace_last_day'
                  ? 'Гарантийный срок (последний день)'
                  : st === 'expired'
                  ? 'Просрочено'
                  : 'В сроке';

              return (
                <Card key={`${client.iin}-${item.contractNumber}`} sx={{ width: '100%' }}>
                  <CardContent sx={{ p: 3.5 }}>
                    <Stack spacing={2.2}>
                      <Stack direction="row" alignItems="center" justifyContent="space-between">
                        <Typography variant="h5" fontWeight={800}>
                          {item.itemName}
                        </Typography>
                        <Chip
                          label={badge}
                          color={
                            st === 'expired'
                              ? 'error'
                              : st === 'main_last_day' || st === 'grace_last_day'
                              ? 'warning'
                              : 'primary'
                          }
                          variant={st === 'expired' ? 'filled' : 'outlined'}
                          sx={{ fontSize: 14, height: 32 }}
                        />
                      </Stack>

                      {showWarn && (
                        <Alert
                          severity={
                            st === 'expired'
                              ? 'error'
                              : st === 'grace_last_day'
                              ? 'warning'
                              : 'info'
                          }
                          variant="outlined"
                        >
                          {statusLabel(TODAY, item)}
                        </Alert>
                      )}

                      <Stack direction={{ xs: 'column', md: 'row' }} spacing={2.5}>
                        <Box flex={1}>
                          <Typography variant="body2" sx={{ opacity: 0.7 }}>
                            ФИО
                          </Typography>
                          <Typography variant="subtitle1">{client.fullName}</Typography>
                        </Box>
                        <Box flex={1}>
                          <Typography variant="body2" sx={{ opacity: 0.7 }}>
                            ИИН
                          </Typography>
                          <Typography variant="subtitle1">{client.iin}</Typography>
                        </Box>
                      </Stack>

                      <Stack direction={{ xs: 'column', md: 'row' }} spacing={2.5}>
                        <Box flex={1}>
                          <Typography variant="body2" sx={{ opacity: 0.7 }}>
                            № договора
                          </Typography>
                          <Typography variant="subtitle1">{item.contractNumber}</Typography>
                        </Box>
                        <Box flex={1}>
                          <Typography variant="body2" sx={{ opacity: 0.7 }}>
                            Срок (осн.)
                          </Typography>
                          <Typography variant="subtitle1">
                            c {formatDateISO(item.startDate)} по {formatDateISO(mainEndISO)}{' '}
                            <span style={{ opacity: 0.7 }}>(гарант. ещё 2 дня)</span>
                          </Typography>

                          {/* Сегодняшняя дата + пояснение */}
                          <Typography variant="body2" sx={{ opacity: 0.7, mt: 1 }}>
                            Сегодня
                          </Typography>
                          <Typography variant="subtitle1">
                            {formatDateISO(TODAY)} — {todayExplain}
                          </Typography>
                        </Box>
                      </Stack>

                      <Stack direction={{ xs: 'column', md: 'row' }} spacing={2.5}>
                        <Box flex={1}>
                          <Typography variant="body2" sx={{ opacity: 0.7 }}>
                            Сумма выдачи
                          </Typography>
                          <Typography variant="subtitle1">{kzt(item.principal)}</Typography>
                        </Box>
                        <Box flex={1}>
                          <Typography variant="body2" sx={{ opacity: 0.7 }}>
                            Накопленный процент (на сегодня)
                          </Typography>
                          <Typography variant="subtitle1">
                            {P.toFixed(1)}% → итого: <b>{kzt(total)}</b>
                          </Typography>
                          <Typography variant="caption" sx={{ opacity: 0.7 }}>
                            Правило: 1-й день 5%, далее по 0.8%/день, без начисления в 2 гарантийных
                            дня.
                          </Typography>
                        </Box>
                      </Stack>
                    </Stack>
                  </CardContent>
                </Card>
              );
            })}
          </Stack>
        )}

        <Box id="contacts" sx={{ mt: 6 }}>
          <Divider sx={{ mb: 2 }} />
          <Typography variant="h6" fontWeight={800} gutterBottom>
            Контакты
          </Typography>
          <Typography>Тел.: +7 (777) 000-00-00 • г. Семей</Typography>
          <Typography sx={{ opacity: 0.7 }}>
            График: ежедневно 9:00—20:00. Выкуп с преимуществом на 15 дней + 2 гарантийных дня.
          </Typography>
        </Box>
      </Stack>
    </Container>
  );
}
