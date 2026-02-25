function Home () {
    return (
      <>
      <div className="bg-indigo-900 flex justify-center">
      <div className="container grid grid-cols-2 text-white">
        <h2 className="text-5xl font-bold">
          Seja bem Vindo!
        </h2>
        <p className="text-xl">
          expresse aqui seus pensamentos e opiniões
        </p>
        <div className="flex justify-around gap-4">
          <div className="round text-white border-white border-solid border-2 py-2 px-4">
            Nova Postagem
          </div>
        </div>
      </div>
      <div className="flex justify-center">
        <img src="https://imgur.com/fyfri1v.png"
          alt="Imagem Página Home"
          className="w-2/3"
        />
      </div>
      
      
      </div>
      </>
    )
  }
export default Home