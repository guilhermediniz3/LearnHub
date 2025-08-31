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
} from '@mantine/core';

import mecanicoImage from "../../assets/imagens/mecanico-verificar-o-nivel-de-oleo-no-motor-carro.jpg"; 

export default function Login() {
  return (
    <SimpleGrid
      cols={{ base: 1, sm: 2 }} 
      spacing={0}
      h="100vh" 
      style={{ overflow: 'hidden' }}
    >
      {/* Coluna da Esquerda: Formulário de login */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#f5f6fa',
        }}
      >
        <Paper
          shadow="md"
          radius="md"
          p="xl"
          withBorder
          // Aumente o valor negativo de marginTop para mover o formulário mais 7cm para cima.
          // Tente um valor em torno de -530px.
          style={{
            maxWidth: 500,
            minWidth: 320,
            width: '100%',
            marginTop: '-530px', // Aumente este valor até atingir a posição desejada
          }}
        >
          <Title 
            order={1} 
            ta="center" 
            fw={700}
            mb="lg"
            c="blue"
          >
            LearnHub
          </Title>

          <Title order={2} 
          ta="center" 
          mb="lg"
          c="blue"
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
            />
            <PasswordInput
              label="Senha"
              placeholder=""
              size="md"
              radius="md"
              required
            />
            <Group justify="space-between" mt="xs">
              <Checkbox label="Mantenha-me conectado" />
              <Anchor href="#" size="sm" onClick={(e) => e.preventDefault()}>
                Esqueceu sua senha ?
              </Anchor>
            </Group>
            <Button fullWidth mt="xl" size="md" radius="md">
              Login
            </Button>
          </Stack>
   
        </Paper>
      </div>

      {/* Coluna da Direita: Container da imagem */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#fff',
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
      </div>
    </SimpleGrid>
  );
}