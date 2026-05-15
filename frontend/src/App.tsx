import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import Cadastro from './pages/Cadastro'
import Dasboard from './pages/Dashboard'

function App(){
  return(
    <BrowserRouter>
      <Routes>
        <Route index element={<Login/>}/>
        <Route path='/cadastro' element={<Cadastro/>}/>
        <Route path='/dashboard' element={<Dasboard/>}/>
      </Routes>
    </BrowserRouter>
  )

}

export default App