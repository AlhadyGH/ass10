import { authRouter, messageRouter, userRouter } from "./modules/index.js";
import connectDB from "./DB/connection.js";
import{globalErrorHandler, NotfoundException} from "./Utils/respouns/error.response.js"
const bootstrap = async (app, express) => {

    app.use(express.json());
     await connectDB()
    app.use("/api/v1/auth", authRouter);
    app.use("/api/v1/message", messageRouter);
    app.use("/api/v1/user", userRouter);

    app.all("/*dummy", (req, res) => {
      NotfoundException("not fond handerl")
      
    });
app.use(globalErrorHandler)
};

export default bootstrap;