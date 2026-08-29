// register
import ApiClinet from "@/config/ApiClinet"
import type LoginData from "@/models/LoginData"
import type RegisterData from "@/models/RegisterData"

export const RegisterUser = async (signupData: RegisterData) => {
    // api call to server to save data
    const response = await ApiClinet.post(`/auth/register`, signupData)
    console.log(response.data)
    return response.data
}

//login

export const loginUser = async (loginData: LoginData) => {
    const response = await ApiClinet.post(`/auth/login`, loginData)
    return response.data
}
//logout
export const logOutUser = async () => {
    const response = await ApiClinet.post(`/auth/logout`)
    return response.data
}
//get current login user
// refresh token 