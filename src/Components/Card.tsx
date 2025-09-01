type Props = {
    title: string,
    image: string,
}

function Card({ title, image }: Props) {
  return (
    <div className="glass p-3 gap-3 rounded-5 d-flex fade-in">
        <img src={image} alt={title} />
        <p className="text-white fw-bold fs-4 text-center m-0">{title}</p>
    </div>
  )
}

export default Card