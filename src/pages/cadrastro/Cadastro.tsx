import { useEffect, useState, type ChangeEvent } from "react"
import { useNavigate } from "react-router-dom"
import { ClipLoader } from "react-spinners"
import { cadastrarUsuario } from "../../services/Service"
import type Usuario from "../../models/Usuario"

function Cadastro() {

  const navigate = useNavigate()
  
  const [isloading, setIsLoading] = useState<boolean>(false)
  const [confimarSenha, setConfirmarSenha] = useState<string>("")
  const [usuario, setUsuario] = useState<Usuario>({
    id: 0,
    nome: "",
    usuario: "",
    senha: "",
    foto: ""
  })

  useEffect(() => {
    if (usuario.id !== 0) {
      // eslint-disable-next-line react-hooks/immutability
      retornar()
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [usuario])

  function retornar() {
    navigate("/")
  }

  function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
    setUsuario({
      ...usuario,
      [e.target.name]: e.target.value
    })
  }

  function handleConfirmarSenha(e: ChangeEvent<HTMLInputElement>) {
    setConfirmarSenha(e.target.value)
  }

  async function cadastrarNovoUsuario(e: ChangeEvent<HTMLFormElement>) {
    e.preventDefault()

    if (confimarSenha === usuario.senha && usuario.senha.length >= 8) {
      setIsLoading(true)
      try {
        await cadastrarUsuario("/usuarios/cadastrar", usuario, setUsuario)
        alert("Usuario cadastrado com sucesso")
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      } catch (error) {
        alert("Erro ao cadastrar usuario")
      }
      setIsLoading(false)
    } else {
      alert("Dados do usuario inconsistentes. Verifique as informações de cadastro.")
      setUsuario({ ...usuario, senha: "" })
      setConfirmarSenha("")
    }
  } 

  return (  
    <>
      <div className="grid grid-cols-1 lg:grid-cols-2 h-screen place-items-center font-bold">
        <div className="bg-[url('https://i.imur.com/ZZFAmzo.jpg')] lg:block hidden bg-no-repeat w-full min-h-screen bg-cover bg-center">
        </div>
     
        <form className="flex justify-center items-center flex-col w-2/3 gap-3" onSubmit={cadastrarNovoUsuario}>
          <h2 className="text-slate-900 text-5xl">Cadastrar</h2>
          <div className="flex flex-col w-full">
            <label htmlFor="nome">Nome</label>
            <input type="text" id="nome" name="nome" placeholder="nome"
              className="border-2 border-slate-700 rounded p-2"
              value={usuario.nome}
              onChange={(e) => atualizarEstado(e)} />
          </div>
          <div className="flex flex-col w-full">
            <label htmlFor="usuario">Usuario</label>
            <input type="text" id="usuario" name="usuario" placeholder="usuario"
              className="border-2 border-slate-700 rounded p-2"
              value={usuario.usuario}
              onChange={(e) => atualizarEstado(e)} />
          </div>
          <div className="flex flex-col w-full">
            <label htmlFor="foto">foto</label>
            <input type="text" id="foto" name="foto" placeholder="foto"
              className="border-2 border-slate-700 rounded p-2"
              value={usuario.foto}
              onChange={(e) => atualizarEstado(e)} />
          </div>
          <div className="flex flex-col w-full">
            <label htmlFor="senha">Senha</label>
            <input type="password" id="senha" name="senha" placeholder="senha"
              className="border-2 border-slate-700 rounded p-2"
              value={usuario.senha}
              onChange={(e) => atualizarEstado(e)} />
          </div>
          <div className="flex flex-col w-full">
            <label htmlFor="confirmarSenha">Confirmar senha</label>
            <input type="password" id="confirmarSenha" name="confirmarSenha" placeholder="confirmar senha"
              className="border-2 border-slate-700 rounded p-2"
              value={confimarSenha}
              onChange={(e) => handleConfirmarSenha(e)} />
            <div className="flex justify-around w-full gap-8">
              <button type="reset" className="rounded text-white bg-red-400 hover:bg-red-700 w-1/2 py-2" onClick={retornar}>
                Cancelar
              </button>
              <button type="submit" className="rounded text-white bg-indigo-400 hover:bg-indigo-900 w-1/2 py-2 flex justify-center">
                {isloading ? <ClipLoader color="#ffffff" size={24} /> : <span>Cadastrar</span>}
              </button>
            </div>
          </div>
        </form>
      </div>
    </>
  )
}

export default Cadastro