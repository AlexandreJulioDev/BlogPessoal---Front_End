import { useContext, useEffect, useState } from "react";
import CardTema from "../cardtema/CardTema";
import { SyncLoader } from "react-spinners";
import { buscar } from "../../../services/Service";
import { AuthContext } from "../../../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import type Tema from "../../../models/Tema";          

function ListaTemas() {

    const navigate = useNavigate();

    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [temas, setTemas] = useState<Tema[]>([])     

    const { usuario, handlelogout } = useContext(AuthContext)  
    const token = usuario.token

    useEffect(() => {
        if (token === "") {
            alert("Você precisa estar logado")
            navigate("/")
        }
    }, [token, navigate])

    useEffect(() => {
        buscarTemas()
    }, [temas.length])

    async function buscarTemas() {
        try {
            setIsLoading(true)
            await buscar("/temas", setTemas, {
                headers: { Authorization: token }
            })
        } catch (error: unknown) {
            if (error instanceof Error && error.message.includes("401")) {
                handlelogout()
            }
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <>
            {isLoading && (
                <div className="flex justify-center w-full my-8">
                    <SyncLoader color="#312e81" size={32} />
                </div>
            )}

            <div className="flex justify-center w-full my-4">
                <div className="container flex flex-col">

                    {(!isLoading && temas.length === 0) && (
                        <span className="text-3xl text-center my-8">
                            Nenhum Tema foi encontrado!
                        </span>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {temas.map((tema) => (
                            <CardTema key={tema.id} tema={tema} />
                        ))}
                    </div>
                </div>
            </div>
        </>
    )
}

export default ListaTemas;