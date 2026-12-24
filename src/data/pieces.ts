import { PiecesSchema, type Piece } from "../types/piece";
import list from '../data/pieces.json'

export const pieceList = PiecesSchema.safeParse(list);
export const getPiecesByContentType = (pieces: Piece[], contentType: string): Piece[] => {
    return pieces.filter((piece) => piece.contentType === contentType);
};
export const getPieceById = (id: string) => {
    if (pieceList.success) {
        return pieceList.data.find((piece: Piece) => piece.id === id);
    }
    return undefined;
};

export const getRandomPieceId = () => {
    if (pieceList.success) {
        const randomIndex = Math.floor(Math.random() * pieceList.data.length);
        const randomPiece = pieceList.data[randomIndex];
        return randomPiece.id;
    }
    return undefined;
}