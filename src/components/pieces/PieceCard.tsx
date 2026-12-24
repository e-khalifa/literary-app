import type { Piece } from "../../types/piece"


function PieceCard({ piece }: { piece: Piece }) {
    return (
        <>
            <h2>{piece.title}</h2>
        <div>
            <p>{piece.contentType}</p>
            <p>{piece.genre}</p>
        </div>
            <p>{piece.description}</p>
            <p>{piece.actualContent}</p>
            <p>{piece.publicationDate}</p>
        </>
    )
    
}
export default PieceCard