import mongoose from 'mongoose';


const mongoConnection= async()=>{
    try {
        const mongo_url= process.env.mongoUrl;
        await mongoose.connect(mongo_url)
        console.log('Database connected');
    } catch (error) {
        console.log('Database connection failed');
        
    }
}
export default mongoConnection;