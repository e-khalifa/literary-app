import { useNavigate } from "react-router";
import { getRandomPieceId } from "../data/pieces";

export function RandomBtn() {
    const navigate = useNavigate();
    return (
        <button onClick={() => {
            const randomId = getRandomPieceId();
            if (randomId) {
                navigate(`/reading/${randomId}`);
            }
        }}>
            Surprize Me
        </button>
    )
}