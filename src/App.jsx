import { useState } from 'react'
import { dadosDicionario } from './dicionario'
import './App.css'

function App() {
 const [termoBusca, setTermoBusca] = useState("");

 const[termoPesquisado, setTermoPesquisado] = useState("");

 const handlePesquisar = (evento) => {
  evento.preventDefault()
  setTermoPesquisado(termoBusca)
 }
 
 const resultados = termoPesquisado.trim() === "" ?
 []
: dadosDicionario.filter((item) => 
item.palavra.toLowerCase().includes(termoPesquisado.toLowerCase())
)
  return (
    <div className='app-container'>
      <div className='card-dicionario'>
        <h1>Mini dicionário</h1>

        <form onSubmit={handlePesquisar} className='area-busca'>
          <input 
          type="text"
          placeholder='Pesquise uma palavra...'
          value={termoBusca}
          className='input-busca'
          onChange={(evento) => setTermoBusca(evento.target.value)} 
          />
          <button type='submit' className='btn-busca'>🔍</button>
        </form>
        <div className='area-resultados'>
          {/* Cenário A: nada foi buscado */}
          {
            termoPesquisado.trim() === "" && (
              <p className='mensagem-instrucao'>
                Comece a digitar para buscar o significado da palavra
              </p>
            )
          }
          {/* Cenário B: não encontrou a palavra */}
          {
            termoPesquisado.trim() !== "" && resultados.length === 0 && (
              <p className='mensagem-vazia'>
                Nenhuma palavra encontrada para "{termoPesquisado}".
              </p>
            )
          }
          {/* Cenário C: encontrou a palavra */}
          {
            resultados.map((item, index) => (
              <div key={index} className='cartao-palavra'>
                <h2>{item.palavra}</h2>
                <span className='classe-gramaticl'>{item.classe}</span>
                <p className='significado'>{item.significado}</p>
              </div>
            ))
          }
        </div>
      </div>
    </div>
  )
}

export default App
