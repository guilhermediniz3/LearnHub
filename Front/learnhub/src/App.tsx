import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/login/Login'; 
import Dashboard from './pages/dashboard/Dashboard'; 

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Agora a rota principal vai para o Login, como no seu código */}
        <Route path="/" element={<Login />} />
        
        {/* A rota de dashboard irá exibir o Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;