import { useState } from 'react'
import './style.scss'

function App() {
  const [lampadaAcesa, setLampadaAcesa] = useState(true)

  function acenderLampada(){
    setLampadaAcesa(!lampadaAcesa)
  }

  return (
    <>
      <div className={`${lampadaAcesa ? "apagada" : "acesa"}`}>
        <div className="container">
        <button onClick={acenderLampada}>
          Interruptor
        </button>
        </div>
      </div>
    </>
  )
}

export default App
