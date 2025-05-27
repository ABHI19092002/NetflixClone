import axios from "axios";
import { loginFailure, loginStart, loginSuccess } from "./AuthActions";

export const loginCall = async (userCredential,dispatch)=>{
    dispatch(loginStart());
    try{
        const res = await axios.post("auth/login", userCredential);
        dispatch(loginSuccess(res.data));
    }catch(err){
        dispatch(loginFailure());
    }
}