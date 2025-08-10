import { Router } from "express"
import { auth, isStudent } from "../middleware/auth.js"
import { capturePayment, sendPaymentSuccessEmail, verifyPayment } from "../controllers/payments.js"
const router = Router()



router.post("/capturePayment", auth, isStudent, capturePayment)
router.post("/verifyPayment", auth, isStudent, verifyPayment)
router.post(
  "/sendPaymentSuccessEmail",
  auth,
  isStudent,
  sendPaymentSuccessEmail
)

export default router;