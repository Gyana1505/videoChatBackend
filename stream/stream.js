import {StreamChat} from "stream-chat"
import "dotenv/config"

const apiKey=process.env.STREAM_API_KEY;
const apiSecret=process.env.STREAM_API_SECREAT;
if (!apiKey || !apiSecret) {
    console.error("Stream api key is not available")
}

export const streamClient=StreamChat.getInstance(apiKey,apiSecret)
export const upsertStreamUser=async(userData)=>{
    try {
        await streamClient.upsertUsers([userData]);
        return userData;
    } catch (error) {
        console.log("error in upstream user")
    }
}

export const generateStreamToken=(userId)=>{
    try {
        //user id should be string
        const userIdStr=userId.toString();
        return streamClient.createToken(userIdStr)
    } catch (error) {
        console.log("error generate in stream token",error)
    }
}