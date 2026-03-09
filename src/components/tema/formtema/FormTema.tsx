import { useState, useContext, useEffect, type ChangeEvent, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import { AuthContext } from "../../../contexts/AuthContext";
import  type Tema from "../../../models/Tema";
import { buscar, atualizar, cadastrar } from "../../../services/Service";

function formtema() {

    const navigate = useNavigate();
    
    const [tema, setTema] = useState<Temas>({} as Temas)

    const [isLoading, setIsLoading] = useState<boolean>(false)

    const { usuario, handleLogout } = useContext(AuthContext)
    const token = usuario.token

    const { id } = useParams<{ id: string }>();

    async function buscarTemaPorId(id: string) {
        try {
            await buscar(`/temas/${id}`, setTema, {
                headers: { Authorization: token }
            })
        } catch (error: any) {
            if (error.toString().includes("401")) {
                handleLogout()
            }
        }
    }

    useEffect(() => {
        if (token === "") {
            alert("Você precisa estar logado")
            navigate("/")
        }
    }, [token])

    useEffect(() => {
        if (id !== undefined) {
            buscarPorId(id)
        }
    }, [id])

    function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
        setTema({
            ...tema,
            [e.target.name]: e.target.value
        })
    }

    function retornar() {
        navigate("/temas")
    }

    async function gerarNovoTema(e: ChangeEvent<HTMLFormElement>) {
        e.preventDefault()
        setIsLoading(true)

        if (id !== undefined) {
            try {
                await atualizar(`/temas/${id}`, tema, setTema, {
                    headers: { Authorization: token }
                })
                alert("Tema atualizado com sucesso")
            }catch (error: any) {
                if (error.toString().includes("401")) {
                    handleLogout()
                } else {
                    alert("Erro ao atualizar tema")
                }
            } 
        } else {
            try {
                await cadastrar("/temas", tema, setTema, {
                    headers: { Authorization: token }
                })
                alert("Tema cadastrado com sucesso")
            } catch (error: any) {
                if (error.toString().includes("401")) {
                    handleLogout()
                } else {
                    alert("Erro ao cadastrar tema")
                }
            }
        }
        setIsLoading(false)
        retornar()

        
    }
 
 
    return (
        <div className="container flex flex-col items-center justify-center mx-auto">
            <h1 className="text-4xl font-bold mb-8">
                {id=== undefined ? 'cadastrar Tema' : 'Editar Tema'}
                </h1>
            <form className="w-1/2 flex flex-col gap-4"
            onSubmit={gerarNovoTema}>
                <div className="flex flex-col gap-2">
                    <label htmlFor="descricao">Descrição do Tema</label>
                    <input type="text"
                    placeholder="Descreva aqui seu tema" 
                    name="descricao"  
                    className="border-2 border-slate-700 rounded p-2"
                    value={tema.descricao}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)}
                    />
                </div>
                <button 
                className=" rounded text-slate-100 bg-indigo-400 hover:bg-indigo-800 w-1/2 py-2 mx-auto flex justify-center"
                    type="submit">
                        { isLoading ?
                        <ClipLoader
                        color="#ffffff"
                        size={24}
                        /> :
                        <span>{id === undefined ? 'cadastrar' : 'Atualizar'}</span>
                    }
                </button>
            </form>
        </div>
    );
}
export default formtema;
