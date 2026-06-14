import Equipo from "./Partido/Equipo"

const Partido = ({golesA, golesB, cambiarGolesA, cambiarGolesB}) => {

    return (
        <div id="partido" className='partido'>
          <Equipo
            nombre={'🇪🇨'}
            goles={golesA}
            aumentar={() => cambiarGolesA(1)}
            reducir={() => cambiarGolesA(-1)}
          />
          
          <div>
            <h2>Vs</h2>
          </div>
          
          <Equipo
            nombre={'🇵🇹'} 
            goles={golesB}
            aumentar={() => cambiarGolesB(1)}
            reducir={() => cambiarGolesB(-1)}
          />
        </div>
    )
}

export default Partido