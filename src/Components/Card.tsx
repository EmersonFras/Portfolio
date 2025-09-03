import { useSignalState } from 'nun-signals';
import ScreenStore from '../Signals/ScreenStore';

type Props = {
    title: string,
    image: string,
    onActivated: () => void,
}

function Card({ title, image, onActivated }: Props) {
    const screenWidth = useSignalState(ScreenStore().getWidth());
    const isSmallScreen = useSignalState(ScreenStore().isSmallScreen());

    return (
        <button className="glass p-3 gap-3 rounded-5 d-flex fade-in hover" onClick={onActivated}>
            <img src={image} alt={title} style={{ maxWidth: 36 }} />
            {(screenWidth > 1250 || (isSmallScreen && screenWidth > 700)) && (
            <p className="fw-bold fs-4 text-center m-0">{title}</p>
            )}
        </button>
    )
}

export default Card