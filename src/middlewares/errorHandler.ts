import type { Request, Response, NextFunction } from 'express';
import type { Apperror } from '../types/appError.js';

export const  errorHAndler=(err:Apperror,req:Request,res:Response,next:NextFunction)=>{
    res.status(err.status || 500).json({
        success:false,
        message:err.message || "Internal Server Error"
    });
};
