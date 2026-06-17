import { connect } from "mongoose"
import { DB_URI } from "../config/config.js"


const connectDB = async () => {
    try {
    await connect(DB_URI)
    console.log(`DB connected sucessfully 😁`);
    
} catch (error) {
    
    console.log(`DB fail to connect 🤷‍♀️::${error}`);
}

}
export default connectDB