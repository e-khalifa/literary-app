import z from "zod"

const ContentType = z.enum(['poem', 'story', 'essay', 'excerpt', 'other'])

const PieceSchema = z.object({
    id: z.string(),
    title: z.string().min(2).max(100),
    author: z.string().nullable(),
    contentType: ContentType,
    genre: z.string().max(100).optional(),
    description: z.string().max(200).optional(),
    actualContent: z.string().optional(),
    publicationDate: z.string().nullable()
})
export const PiecesSchema = z.array(PieceSchema)

export type Piece = z.infer<typeof PieceSchema>