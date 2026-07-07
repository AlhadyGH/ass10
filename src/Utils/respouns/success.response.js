export const succesResponse = ({
    res,
    statusCode = 200,
    message = "Done",
    data = []
}) => {

    return res.status(statusCode).json({
        message,
        data
    });

}