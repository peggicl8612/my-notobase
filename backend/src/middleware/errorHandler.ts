import { Request, Response, NextFunction } from 'express'
import {StatusCodes, ReasonPhrases} from 'http-status-codes'
import type { ApiErrorResponse } from '@shared/types/api.js'
 
export const errorHandler = (
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    console.error('Error', err)

    const response: ApiErrorResponse = {
        success: false,
        message: ReasonPhrases.INTERNAL_SERVER_ERROR,
        error: err.message || ReasonPhrases.INTERNAL_SERVER_ERROR
    }

    if (process.env.NODE_ENV === 'development') {
        console.error('Error stack:', err.stack)
    }

    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(response)
}

export const notFoundHandler = (req: Request, res: Response) => {
    const response: ApiErrorResponse = {
        success: false,
        message: ReasonPhrases.NOT_FOUND,
        error: ReasonPhrases.NOT_FOUND
    }
    res.status(StatusCodes.NOT_FOUND).json(response)
}
