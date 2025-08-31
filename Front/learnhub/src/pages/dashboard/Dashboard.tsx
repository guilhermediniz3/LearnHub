import React from 'react';
import MenuLateral from '../../components/menulateral/MenuLateral';

function Dashboard() {
  return (
    <div>
      <MenuLateral />
      <h1>Bem-vindo ao Dashboard!</h1>
      {/* Outros conteúdos do seu dashboard aqui */}
    </div>
  );
}

export default Dashboard;