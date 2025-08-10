import { Router } from "express"
import { auth, isInstructor } from "../middleware/auth.js"
import { deleteAccount, getAllUserDetails, getEnrolledCourses, instructorDashboard, updateDisplayPicture, updateProfile } from "../controllers/profile.js"

const router = Router()


router.delete("/deleteProfile", auth, deleteAccount)
router.put("/updateProfile", auth, updateProfile)
router.get("/getUserDetails", auth, getAllUserDetails)

router.get("/getEnrolledCourses", auth, getEnrolledCourses)
router.put("/updateDisplayPicture", auth, updateDisplayPicture)
router.get("/instructorDashboard", auth, isInstructor, instructorDashboard)
export default router; 