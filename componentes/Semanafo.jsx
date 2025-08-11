import {useState} from 'react'

function Semanafo() {
    const [isSemanafo, setSemanafo] = useState(false)
  return (
    <div>
        <button onClick={()=> setSemanafo(!isSemanafo)}>
            botão
        </button>
    <p style={{color: isSemanafo ? 'green' : 'red' }}>{isSemanafo? 'Está Verde!' : 'Está Vermelho!'}</p>
    </div>
  )
}

export default Semanafo