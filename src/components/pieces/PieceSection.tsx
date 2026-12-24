import { Link } from "react-router";
import type { Piece } from "../../types/piece";

export function PieceSection({ pieces, title }: { pieces: Piece[], title: string }) {
    return (
        <>
            <h2>{title}</h2>
            {pieces.map((piece: Piece) => (
                <Link to={`/reading/${piece.id}`} key={piece.id}>

                    <h3>{piece.title}</h3>
                    <p>{piece.description}</p>

                </Link>

            ))}
        </>
    )
}