import { useEffect, useState } from "react"
import Partido from "./Partido"
import Restart from './Restart'
import ResultText from './ResultText'

const Match = () => {
    const [golesA, setGolesA] = useState(0);
    const [golesB, setGolesB] = useState(0);

    const [datosPokemon, setDatosPokemon] = useState({})
    
    useEffect(() => {
        fetch('https://pokeapi.co/api/v2/pokemon/ditto')
            .then(res => res.json())
            .then(json => setDatosPokemon(json))
            .catch(error => console.error("Error API: ", error))
    }, [])


    const cambiarA = (cantidad) => {
        setGolesA(anterior => anterior + cantidad)
    }

    const cambiarB = (cantidad) => {
        setGolesB(anterior => anterior + cantidad)
    }

    const handlerRestart = () => {
        setGolesA(0)
        setGolesB(0)
    }

    const resultado = golesA > golesB ? 'Ecuador Gana' :
                      golesB > golesA ? 'Portugal Gana' :
                      golesA === golesB ? 'Empata' :
                      ''
    
    return (
        <>
            <section id="match">
                <Partido
                    golesA={golesA}
                    golesB={golesB}
                    cambiarGolesA={cambiarA}
                    cambiarGolesB={cambiarB}
                />
                <ResultText resultado={resultado} />
                <Restart metodo={handlerRestart} />   
            </section>

            <section>
                <h2>{datosPokemon.name}</h2>
                <h3>{datosPokemon.order}</h3>
            </section>
        </>
    )
}

export default Match