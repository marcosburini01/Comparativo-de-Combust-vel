import { useState, FormEvent } from 'react'
import './App.css'
import logoImg from './assets/logo.png'

/*
Calculo: alcool / gasolina
E se o resultado for menor que 0.7 compensa usar o alcool
*/

interface infoProps{
  title: string;
  gasolina: string | number;
  alcool: string | number;
}

function App() {
  const [gasolinaInput, setGasolinaInput] = useState(0)
  const [alcoolInput, setAlcoolInput] = useState(0)
  const [info, setInfo] = useState<infoProps>()

  function calcular(event: FormEvent){
    event.preventDefault();

    let calculo = (alcoolInput / gasolinaInput)

    if(calculo <= 0.7){
      setInfo({
        title: "compensa usar alcool!",
        gasolina: formatarMoeda(gasolinaInput),
        alcool: formatarMoeda(alcoolInput)
      })
    }else{
      setInfo({
        title: "compensa usar gasolina!",
        gasolina: formatarMoeda(gasolinaInput),
        alcool: formatarMoeda(alcoolInput)
      })
    }
  }

  function formatarMoeda(valor:number){
    let valorFormatado = valor.toLocaleString("pt-br", {
      style: "currency",
      currency: "BRL"
    })

    return valorFormatado;
  }

  return (
      <div>
        <main className='container' onSubmit={calcular}> 
          <img className='logo' src={logoImg} alt="Logo do Site" />
          <h1 className='title'>Qual a melhor opção</h1>

          <form className='form'>
            <label>Alcool (preço por litro): </label>
            <input className='input' value={alcoolInput} onChange={(e) => setAlcoolInput(Number(e.target.value))} type="number" placeholder='4.90' min="1" step="0.01" required/>

             <label>Gasolina (preço por litro): </label>
             <input className='input' value={gasolinaInput} onChange={(e) => setGasolinaInput(Number(e.target.value))} type="number" placeholder='4.90' min="1" step="0.01" required/>

            <input className="button" type="submit" value="calcular" />
          </form>

          {info && Object.keys(info).length > 0 && (
            <section className='result'>
              <h2 className='resultTitle'>{info.title}</h2>
              <span>Alcool {info.alcool}</span>
              <span>Gasolina {info.gasolina}</span>
            </section>
          )}

        </main>

      </div>
  )
}

export default App
