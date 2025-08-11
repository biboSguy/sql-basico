import {useState} from 'react'

function Estadodisindis() {
    const [isDisponivel, setDisponivel] = useState(false)
  return (
    <div>
        <button onClick={()=> setDisponivel(!isDisponivel)}>
            botão
        </button>

    <p style={{color: isDisponivel ? 'green' : 'red' }}>{isDisponivel? 'Disponivel!' : 'Indisponivel!'}</p>
    </div>
  )
}

export default Estadodisindis
