import {
  Anchor,
  Button,
  Checkbox,
  Paper,
  PasswordInput,
  Text,
  TextInput,
  Title,
  Stack,
  Group,
  SimpleGrid,
  useMantineColorScheme,
  ActionIcon,
  Box,
} from '@mantine/core';
import { IconSun, IconMoon } from '@tabler/icons-react';
import { useLocalStorage } from '@mantine/hooks';
import mecanicoImage from "../../assets/imagens/mecanico-verificar-o-nivel-de-oleo-no-motor-carro.jpg"; 

export default function Login() {
  const { colorScheme, toggleColorScheme } = useMantineColorScheme();
  const isDark = colorScheme === 'dark';
  
  const [keepConnected, setKeepConnected] = useLocalStorage({
    key: 'keep-connected',
    defaultValue: false,
  });

  return (
    <SimpleGrid
      cols={{ base: 1, sm: 2 }} 
      spacing={0}
      h="100vh" 
      style={{ 
        overflow: 'hidden',
        backgroundColor: isDark ? '#1a1b1e' : '#f5f6fa',
        transition: 'background-color 0.3s ease',
      }}
    >
      {/* Botão de toggle dark/light no canto superior direito */}
      <ActionIcon
        variant="subtle"
        size="lg"
        onClick={toggleColorScheme}
        style={{
          position: 'absolute',
          top: 20,
          right: 20,
          zIndex: 1000,
          color: isDark ? '#fff' : '#000',
        }}
      >
        {isDark ? <IconSun size="1.2rem" /> : <IconMoon size="1.2rem" />}
      </ActionIcon>

      {/* Coluna da Esquerda: Formulário de login */}
      <Box
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: 'transparent',
        }}
      >
        <Paper
          shadow="md"
          radius="md"
          p="xl"
          withBorder
          style={{
            maxWidth: 500,
            minWidth: 320,
            width: '100%',
            marginTop: '-530px',
            backgroundColor: isDark ? '#2d2d30' : '#fff',
            borderColor: isDark ? '#373a40' : '#dee2e6',
            transition: 'all 0.3s ease',
          }}
        >
          <Title 
            order={1} 
            ta="center" 
            fw={700}
            mb="lg"
            c={isDark ? 'blue.4' : 'blue.7'}
          >
            LearnHub
          </Title>

          <Title 
            order={2} 
            ta="center" 
            mb="lg"
            c={isDark ? 'blue.4' : 'blue.7'}
          >
            Treinamentos
          </Title>

          <Stack>
            <TextInput
              label="Usuário"
              placeholder=""
              size="md"
              radius="md"
              required
              styles={{
                label: {
                  color: isDark ? '#e9ecef' : '#495057',
                },
                input: {
                  backgroundColor: isDark ? '#25262b' : '#fff',
                  borderColor: isDark ? '#373a40' : '#ced4da',
                  color: isDark ? '#e9ecef' : '#495057',
                },
              }}
            />
            <PasswordInput
              label="Senha"
              placeholder=""
              size="md"
              radius="md"
              required
              styles={{
                label: {
                  color: isDark ? '#e9ecef' : '#495057',
                },
                input: {
                  backgroundColor: isDark ? '#25262b' : '#fff',
                  borderColor: isDark ? '#373a40' : '#ced4da',
                  color: isDark ? '#e9ecef' : '#495057',
                },
                innerInput: {
                  color: isDark ? '#e9ecef' : '#495057',
                },
              }}
            />
            <Group justify="space-between" mt="xs">
              <Checkbox 
                label="Mantenha-me conectado" 
                checked={keepConnected}
                onChange={(event) => setKeepConnected(event.currentTarget.checked)}
                styles={{
                  label: {
                    color: isDark ? '#e9ecef' : '#495057',
                  },
                }}
              />
              <Anchor 
                href="#" 
                size="sm" 
                onClick={(e) => e.preventDefault()}
                c={isDark ? 'blue.4' : 'blue.7'}
              >
                Esqueceu sua senha?
              </Anchor>
            </Group>
            <Button 
              fullWidth 
              mt="xl" 
              size="md" 
              radius="md"
              color={isDark ? 'blue.6' : 'blue.7'}
            >
              Login
            </Button>
          </Stack>
        </Paper>
      </Box>

      {/* Coluna da Direita: Container da imagem - SEM ALTERAÇÕES NA IMAGEM */}
      <Box
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: isDark ? '#1a1b1e' : '#fff', // Apenas o fundo muda
          transition: 'background-color 0.3s ease',
        }}
      >
        <img
          src={mecanicoImage}
          alt="Mecânico verificando o óleo do carro"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </Box>
    </SimpleGrid>
  );
}