interface TeamCardProps {
  imagen: string
  nombre: string
  descripcion: string
}

function TeamCard({ imagen, nombre, descripcion }: TeamCardProps) {
  return (
    <div className="team-card">
      <img src={imagen} alt={nombre} />
      <h3>{nombre}</h3>
      <p>{descripcion}</p>
    </div>
  )
}

export default TeamCard