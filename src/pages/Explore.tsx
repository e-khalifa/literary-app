import { useState } from "react";
import { type Piece } from "../types/piece";
import { PieceSection } from "../components/pieces/PieceSection";
import { getPiecesByContentType, pieceList } from "../data/pieces";
import { RandomBtn } from "../components/RandomBtn";

export function ExplorePage() {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredPieces = pieceList.success ? pieceList.data.filter((piece: Piece) => piece.title.toLowerCase().includes(searchTerm.toLowerCase()) || piece.description?.toLowerCase().includes(searchTerm.toLowerCase()) || piece.actualContent?.toLowerCase().includes(searchTerm.toLowerCase()) || piece.author?.toLowerCase().includes(searchTerm.toLowerCase())) : [];

    const essays = getPiecesByContentType(filteredPieces, 'essay');
    const stories = getPiecesByContentType(filteredPieces, 'story');
    const poems = getPiecesByContentType(filteredPieces, 'poem');
    const excerpts = getPiecesByContentType(filteredPieces, 'excerpt');


    return (
        <>
            <input value={searchTerm} type="text" placeholder="Search pieces..." onChange={(e) => setSearchTerm(e.target.value)} />
            {searchTerm &&
                <h2>Search Results for "{searchTerm}"</h2>
            }
            {pieceList.success && filteredPieces.length === 0 && <p>No pieces found.</p>}
            {!pieceList.success && <p>Failed to load pieces. {pieceList.error.message}</p>}

            {essays.length > 0 && <PieceSection pieces={essays} title="Essays" />}
            {stories.length > 0 && <PieceSection pieces={stories} title="Stories" />}
            {poems.length > 0 && <PieceSection pieces={poems} title="Poems" />}
            {excerpts.length > 0 && <PieceSection pieces={excerpts} title="Excerpts" />}
            <RandomBtn></RandomBtn>
        </>

    )
}
