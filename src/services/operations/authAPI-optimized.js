import { toast } from "react-hot-toast"
import { setLoading, setToken } from "../../slices/authSlice"
import { resetCart } from "../../slices/cartSlice"
import { setUser } from "../../slices/profileSlice"
import { apiConnector } from "../apiConnector"
import { endpoints } from "../apis"

const {
  SENDOTP_API,
  SIGNUP_API,
  LOGIN_API,
  RESETPASSTOKEN_API,
  RESETPASSWORD_API,
} = endpoints

// Utility functions
const handleApiError = (error, defaultMessage) => {
  console.error("API Error:", error)
  toast.error(error.response?.data?.message || defaultMessage)
  throw error
}

const showToast = (message, type = 'success') => toast[type](message)

// Optimized API calls with ES6+ features
export const sendOtp = (email, navigate) => async (dispatch) => {
  const toastId = toast.loading("Loading...")
  dispatch(setLoading(true))
  
  try {
    const { data } = await apiConnector("POST", SENDOTP_API, {
      email,
      checkUserPresent: true,
    })
    
    if (!data.success) throw new Error(data.message)
    
    showToast("OTP Sent Successfully")
    navigate("/verify-email")
  } catch (error) {
    handleApiError(error, "Could Not Send OTP")
  } finally {
    dispatch(setLoading(false))
    toast.dismiss(toastId)
  }
}

export const signUp = (userData, navigate) => async (dispatch) => {
  const toastId = toast.loading("Loading...")
  dispatch(setLoading(true))
  
  try {
    const { data } = await apiConnector("POST", SIGNUP_API, userData)
    
    if (!data.success) throw new Error(data.message)
    
    showToast("Signup Successful")
    navigate("/login")
  } catch (error) {
    handleApiError(error, "Signup Failed")
    navigate("/signup")
  } finally {
    dispatch(setLoading(false))
    toast.dismiss(toastId)
  }
}

export const login = (credentials, navigate) => async (dispatch) => {
  const toastId = toast.loading("Loading...")
  dispatch(setLoading(true))
  
  try {
    const { data } = await apiConnector("POST", LOGIN_API, credentials)
    
    if (!data.success) throw new Error(data.message)
    
    const { token, user } = data
    const userImage = user?.image || 
      `https://api.dicebear.com/5.x/initials/svg?seed=${user.firstName} ${user.lastName}`
    
    dispatch(setToken(token))
    dispatch(setUser({ ...user, image: userImage }))
    
    localStorage.setItem("token", JSON.stringify(token))
    showToast("Login Successful")
    navigate("/dashboard/my-profile")
  } catch (error) {
    handleApiError(error, "Login Failed")
  } finally {
    dispatch(setLoading(false))
    toast.dismiss(toastId)
  }
}

export const getPasswordResetToken = (email, setEmailSent) => async (dispatch) => {
  const toastId = toast.loading("Loading...")
  dispatch(setLoading(true))
  
  try {
    const { data } = await apiConnector("POST", RESETPASSTOKEN_API, { email })
    
    if (!data.success) throw new Error(data.message)
    
    showToast("Reset Email Sent")
    setEmailSent(true)
  } catch (error) {
    handleApiError(error, "Failed To Send Reset Email")
  } finally {
    toast.dismiss(toastId)
    dispatch(setLoading(false))
  }
}

export const resetPassword = (passwordData, token, navigate) => async (dispatch) => {
  const toastId = toast.loading("Loading...")
  dispatch(setLoading(true))
  
  try {
    const { data } = await apiConnector("POST", RESETPASSWORD_API, {
      ...passwordData,
      token,
    })
    
    if (!data.success) throw new Error(data.message)
    
    showToast("Password Reset Successfully")
    navigate("/login")
  } catch (error) {
    handleApiError(error, "Failed To Reset Password")
  } finally {
    toast.dismiss(toastId)
    dispatch(setLoading(false))
  }
}

export const logout = (navigate) => (dispatch) => {
  dispatch(setToken(null))
  dispatch(setUser(null))
  dispatch(resetCart())
  
  localStorage.removeItem("token")
  localStorage.removeItem("user")
  
  showToast("Logged Out")
  navigate("/")
}
