<<<<<<< HEAD
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/home/Home';
import Navbar from './components/navbar/Navbar'
import Footer from './components/footer/Footer';
import DeletarTema from './components/tema/deletartema/DeletarTema';
import ListaTemas from './components/tema/listatemas/ListaTemas';
import Cadastro from './pages/cadrastro/Cadastro';
import Login from './pages/login/Login';
import { AuthProvider } from './contexts/AuthContext';
import FormTema from './components/tema/formtema/FormTema';

function App() {
  return (
    <>
    <AuthProvider>
    <BrowserRouter>
    <Navbar/>
    <div className="min-h-[80vh]">
    <Routes>
      <Route path='/Cadastro' element={<Cadastro />}/>
      <Route path='/' element={<Login />}/>
      <Route path='/home' element={<Home/>}/>
      <Route path='/temas' element={<ListaTemas/>}/>
      <Route path="/cadastrartema" element={<FormTema />} />
      <Route path="/editartema/:id" element={<FormTema />} />
      <Route path="/deletartema/:id" element={<DeletarTema />} />
    </Routes>
    </div>
    <Footer/>
    </BrowserRouter>
    </AuthProvider>
    </>
=======
import Home from './pages/home/Home';

function App() {
  return(
    <Home/>
>>>>>>> d35cbc69e245644ed59016c4dfc91d21ea871f43
   );
}
export default App;