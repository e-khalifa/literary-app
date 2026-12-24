import { useParams } from "react-router";
import { getPieceById } from "../data/pieces";

export function ReadingPage() {
    const { id } = useParams();

    const piece = getPieceById(id || '');

    if (!piece) {
        return <p>Piece not found.</p>;
    }

    return (
        <>
            <h1>{piece.title}</h1>
            <p>{piece.author}</p>
            <p>{piece.contentType}</p>
            <p>{piece.genre}</p>
            <p>{piece.description}</p>
            <p>{piece.actualContent}</p>
            <p>{piece.publicationDate}</p>
        </>
    )

}