import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'


// Utilize a API abaixo para puxar a lista de produto
// https://ranekapi.origamid.dev/json/api/produto
// Cada produto possui o id, o mesmo pode ser passado na api para retornar os dados desse produto específico
// https://ranekapi.origamid.dev/json/api/produto/notebook

createRoot(document.getElementById('root')!).render(
  <StrictMode>  
    <App />
  </StrictMode>,
)
