type Props = {
    title: string,
    image: string,
    onActivated: () => void,
}

function Card({ title, image, onActivated }: Props) {
  return (
    <button className="glass p-3 gap-3 rounded-5 d-flex fade-in hover" onClick={onActivated}>
        <img src={image} alt={title} />
        <p className="text-white fw-bold fs-4 text-center m-0">{title}</p>
    </button>
  )
}

export default Card