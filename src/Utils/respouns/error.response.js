export const ErrorREsponse =({
    message = "Error",
    status =400,
    extra =undefined
})=>{
    const error = new Error(typeof message=="String"?message:message?.message, );

error.status =status;
error.extra=extra;
throw error;


};
export const BadRequestException=( 
    message ="BadRequestException",
    extra = undefined
)=>{
    return ErrorREsponse({message , status:400,extra});
}
export const ConflictException=( 
    message ="ConflictException",
    extra = undefined
)=>{
    return ErrorREsponse({message , status:409,extra});
}
export const NotfoundException=( 
    message ="NotfoundException",
    extra = undefined
)=>{
    return ErrorREsponse({message , status:404,extra});
}
export const unauthorizedException=( 
    message ="unauthorizedException",
    extra = undefined
)=>{
    return ErrorREsponse({message , status:401,extra});
}
export const forbiddenException=( 
    message ="forbiddenException",
    extra = undefined
)=>{
    return ErrorREsponse({message , status:403,extra});
}
export const globalErrorHandler =(err,req,res,next)=>{}