import React, { useState } from 'react';
import {
  AppShell,
  Group,
  Box,
  useMantineTheme,
  useMantineColorScheme,
  NavLink,
  Burger,
  Text,
  ActionIcon,
  Tooltip,
  Collapse,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import {
  IconHome,
  IconSettings,
  IconUser,
  IconLock,
  IconSun,
  IconMoon,
  IconChevronDown,
  IconChevronUp,
  IconBook,
} from '@tabler/icons-react';

import logoLampada from '../../assets/imagens/minhalogo.png';

const MenuLateral = ({ children }) => {
  const [opened, { toggle }] = useDisclosure(false);
  const [settingsOpened, setSettingsOpened] = useState(false);
  const [cursosOpened, setCursosOpened] = useState(false);
  const theme = useMantineTheme();
  const { colorScheme, toggleColorScheme } = useMantineColorScheme();
  const isDark = colorScheme === 'dark';

  const navigateTo = (path) => {
    console.log(`Navegando para: ${path}`);
  };

  // ---- estilos reutilizáveis ----
  const navLinkStyles = {
    root: {
      borderRadius: theme.radius.sm,
      '&:hover': {
        backgroundColor: isDark ? theme.colors.dark[6] : theme.colors.gray[1],
      },
      '&:focus, &:focus-visible': {
        outline: 'none',
        boxShadow: 'none',
      },
    },
    label: {
      fontSize: theme.fontSizes.sm,
      fontWeight: 400,
    },
  };

  // 🔹 Cor de fundo igual ao header/navbar
  const headerBgColor = isDark ? theme.colors.dark[7] : theme.white;

  const logoBoxStyle = {
    display: 'flex',
    alignItems: 'center',
    padding: '4px 8px',
    borderRadius: theme.radius.sm,
    backgroundColor: headerBgColor,
    transition: 'background-color 0.2s ease',
  };

  // 🔹 Estilo para submenu lateral (quando o menu está recolhido)
  const submenuFlyoutStyle = {
    position: 'absolute',
    left: '60px',
    backgroundColor: isDark ? theme.colors.dark[7] : theme.white,
    borderRadius: theme.radius.md,
    boxShadow: theme.shadows.sm,
    minWidth: '160px',
    zIndex: 1000,
    border: isDark
      ? `1px solid ${theme.colors.dark[5]}`
      : `1px solid ${theme.colors.gray[2]}`,
  };

  return (
    <AppShell
      padding="md"
      navbar={{
        width: opened ? 250 : 60,
        breakpoint: 'sm',
        collapsed: { mobile: !opened },
      }}
      header={{ height: 60 }}
      styles={{
        main: {
          backgroundColor: isDark ? theme.colors.dark[8] : theme.colors.gray[0],
        },
        header: {
          border: 'none',
          backgroundColor: headerBgColor,
          boxShadow: isDark
            ? '0 1px 3px rgba(0,0,0,0.3)'
            : '0 1px 3px rgba(0,0,0,0.1)',
        },
      }}
    >
      {/* HEADER */}
      <AppShell.Header>
        <Group h="100%" px="md">
          <Burger
            opened={opened}
            onClick={toggle}
            size="sm"
            style={{ backgroundColor: 'transparent', outline: 'none' }}
            styles={{
              burger: {
                color: isDark ? theme.colors.dark[0] : theme.colors.gray[7],
                '&:hover': { backgroundColor: 'transparent' },
                '&:focus, &:focus-visible': { outline: 'none', boxShadow: 'none' },
              },
            }}
          />

          {/* Logo + Texto */}
          <Box style={logoBoxStyle}>
            <img
              src={logoLampada}
              alt="Logo Lâmpada"
              style={{ height: 40, width: 'auto' }}
            />
            {opened && (
              <Text
                ml="xs"
                fz="xl"
                fw={700}
                c={isDark ? theme.colors.blue[4] : theme.colors.blue[7]}
                style={{ transition: 'color 0.2s ease', lineHeight: 1 }}
              >
                LearnHub
              </Text>
            )}
          </Box>
        </Group>
      </AppShell.Header>

      {/* NAVBAR */}
      <AppShell.Navbar p="xs">
        <AppShell.Section grow mt="sm">
          {/* Início */}
          <NavLink
            label={opened ? 'Início' : null}
            leftSection={<IconHome size="1.1rem" stroke={1.5} />}
            onClick={() => navigateTo('/dashboard')}
            variant="subtle"
            styles={navLinkStyles}
          />

          {/* Cursos */}
          <NavLink
            label={opened ? 'Cursos' : null}
            leftSection={<IconBook size="1.1rem" stroke={1.5} />}
            rightSection={
              opened && (
                cursosOpened ? (
                  <IconChevronUp size="0.9rem" stroke={1.5} />
                ) : (
                  <IconChevronDown size="0.9rem" stroke={1.5} />
                )
              )
            }
            onClick={() => setCursosOpened(!cursosOpened)}
            active={cursosOpened}
            styles={navLinkStyles}
          />

          {/* Submenu de Cursos (quando expandido) */}
          {opened && (
            <Collapse in={cursosOpened}>
              <Box pl="xl">
                <NavLink
                  label="Meus Cursos"
                  onClick={() => navigateTo('/cursos/meus')}
                  variant="subtle"
                  styles={navLinkStyles}
                />
                <NavLink
                  label="Todos os Cursos"
                  onClick={() => navigateTo('/cursos/todos')}
                  variant="subtle"
                  styles={navLinkStyles}
                />
              </Box>
            </Collapse>
          )}

          {/* 🔹 recolhido: submenu lateral de Cursos */}
          {!opened && cursosOpened && (
            <Box style={submenuFlyoutStyle}>
              <NavLink
                label="Meus Cursos"
                onClick={() => navigateTo('/cursos/meus')}
                variant="subtle"
                styles={navLinkStyles}
              />
              <NavLink
                label="Todos os Cursos"
                onClick={() => navigateTo('/cursos/todos')}
                variant="subtle"
                styles={navLinkStyles}
              />
            </Box>
          )}

          {/* Configurações */}
          <NavLink
            label={opened ? 'Configurações' : null}
            leftSection={<IconSettings size="1.1rem" stroke={1.5} />}
            rightSection={
              opened && (
                settingsOpened ? (
                  <IconChevronUp size="0.9rem" stroke={1.5} />
                ) : (
                  <IconChevronDown size="0.9rem" stroke={1.5} />
                )
              )
            }
            onClick={() => setSettingsOpened(!settingsOpened)}
            active={settingsOpened}
            styles={navLinkStyles}
          />

          {/* Submenu de Configurações (quando expandido) */}
          {opened && (
            <Collapse in={settingsOpened}>
              <Box pl="xl">
                <NavLink
                  label="Perfil"
                  leftSection={<IconUser size="1.1rem" stroke={1.5} />}
                  onClick={() => navigateTo('/settings/profile')}
                  variant="subtle"
                  styles={navLinkStyles}
                />
                <NavLink
                  label="Segurança"
                  leftSection={<IconLock size="1.1rem" stroke={1.5} />}
                  onClick={() => navigateTo('/settings/security')}
                  variant="subtle"
                  styles={navLinkStyles}
                />
              </Box>
            </Collapse>
          )}

          {/* 🔹 recolhido: submenu lateral de Configurações */}
          {!opened && settingsOpened && (
            <Box style={submenuFlyoutStyle}>
              <NavLink
                label="Perfil"
                leftSection={<IconUser size="1.1rem" stroke={1.5} />}
                onClick={() => navigateTo('/settings/profile')}
                variant="subtle"
                styles={navLinkStyles}
              />
              <NavLink
                label="Segurança"
                leftSection={<IconLock size="1.1rem" stroke={1.5} />}
                onClick={() => navigateTo('/settings/security')}
                variant="subtle"
                styles={navLinkStyles}
              />
            </Box>
          )}
        </AppShell.Section>

        {/* Toggle Dark/Light */}
        <AppShell.Section>
          <Tooltip
            label={isDark ? 'Modo claro' : 'Modo escuro'}
            position="right"
            disabled={opened}
          >
            <ActionIcon
              variant="subtle"
              size="lg"
              onClick={toggleColorScheme}
              style={{
                width: '100%',
                justifyContent: opened ? 'flex-start' : 'center',
                color: isDark ? theme.colors.dark[0] : theme.colors.gray[7],
                outline: 'none',
              }}
              styles={{
                root: {
                  '&:hover': {
                    backgroundColor: isDark
                      ? theme.colors.dark[6]
                      : theme.colors.gray[1],
                  },
                  '&:focus, &:focus-visible': {
                    outline: 'none',
                    boxShadow: 'none',
                  },
                },
              }}
            >
              {isDark ? (
                <IconSun size="1.1rem" stroke={1.5} />
              ) : (
                <IconMoon size="1.1rem" stroke={1.5} />
              )}
              {opened && (
                <Text ml="md" size="sm" style={{ fontWeight: 400 }}>
                  {isDark ? 'Modo claro' : 'Modo escuro'}
                </Text>
              )}
            </ActionIcon>
          </Tooltip>
        </AppShell.Section>
      </AppShell.Navbar>

      <AppShell.Main>{children}</AppShell.Main>
    </AppShell>
  );
};

export default MenuLateral;