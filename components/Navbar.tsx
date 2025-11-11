// src/components/NavBar.tsx
'use client';

import { AppBar, Box, Button, Container, Toolbar, Typography } from '@mui/material';

export default function NavBar() {
  return (
    <AppBar
      position="sticky"
      color="transparent"
      elevation={0}
      sx={{ borderBottom: '1px solid rgba(201,162,39,0.25)' }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ gap: 2, py: 1 }}>
          <Typography variant="h6" sx={{ fontWeight: 800, color: 'primary.main' }}>
            Актив Ломбард
          </Typography>
          <Box sx={{ flexGrow: 1 }} />
          <Button href="#home" color="inherit">
            Главная
          </Button>
          <Button href="#search" color="inherit">
            Мои товары
          </Button>
          <Button href="#contacts" color="inherit">
            Контакты
          </Button>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
