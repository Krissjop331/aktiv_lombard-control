// src/app/page.tsx
import { Box, Container, Typography } from '@mui/material';
import NavBar from '@/components/Navbar';
import Search from '@/components/Search';

export default function Page() {
  return (
    <>
      <NavBar />
      <Box
        sx={{
          background:
            'radial-gradient(1200px 600px at 10% -10%, rgba(201,162,39,0.12), transparent), radial-gradient(800px 400px at 90% -10%, rgba(201,162,39,0.08), transparent)',
          borderBottom: '1px solid rgba(201,162,39,0.2)',
        }}
      >
        <Container maxWidth="lg" sx={{ py: 6 }}>
          <Typography variant="h3" fontWeight={900}>
            Проверьте свои товары
          </Typography>
          <Typography sx={{ mt: 1, opacity: 0.8 }}>
            Быстрый поиск по <b>№ договора</b>, <b>ИИН</b> или <b>ФИО</b>. Сразу покажем сумму к
            выкупу на сегодня.
          </Typography>
        </Container>
      </Box>

      <Search />
    </>
  );
}
