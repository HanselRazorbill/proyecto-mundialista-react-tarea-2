const Equipo = ({nombre, goles, aumentar, reducir}) => {    
    return(
        <div>
            <h3>{nombre}</h3>
            <h1>{goles}</h1>
            <button className="aumenta" onClick={aumentar}>⚽️+</button>
            <button className="reduce" onClick={reducir}>⚽️-</button>
        </div>
    )
}

export default Equipo