import { Router } from 'express'
import { auth, isInstructor, isStudent, isAdmin } from '../middleware/auth.js'
import {
  createCourse,
  editCourse,
  getAllCourses,
  getCourseDetails,
  getFullCourseDetails,
  deleteCourse,
  getInstructorCourses
} from '../controllers/Course.js'
import {
  createSection,
  updateSection,
  deleteSection
} from '../controllers/Section.js'
import {
  createSubSection,
  updateSubSection,
  deleteSubSection,
} from '../controllers/Subsection.js'


import {
  showAllCategories,
  createCategory,
  categoryPageDetails,
} from '../controllers/Category.js'
import { createRating, getAllRatingReview, getAverageRating } from '../controllers/RatingAndReview.js'
import { updateCourseProgress } from '../controllers/courseProgress.js'

const courseRoutes = Router()

courseRoutes.post("/createCourse", auth, isInstructor, createCourse)
courseRoutes.post("/editCourse", auth, isInstructor, editCourse)
courseRoutes.post("/addSection", auth, isInstructor, createSection)
courseRoutes.post("/updateSection", auth, isInstructor, updateSection)
courseRoutes.post("/deleteSection", auth, isInstructor, deleteSection)
courseRoutes.post("/updateSubSection", auth, isInstructor, updateSubSection)
courseRoutes.post("/deleteSubSection", auth, isInstructor, deleteSubSection)
courseRoutes.post("/addSubSection", auth, isInstructor, createSubSection)
courseRoutes.get("/getInstructorCourses", auth, isInstructor, getInstructorCourses)
courseRoutes.get("/getAllCourses", getAllCourses)
courseRoutes.post("/getCourseDetails", getCourseDetails)
courseRoutes.post("/getFullCourseDetails", auth, getFullCourseDetails)
 courseRoutes.post("/updateCourseProgress", auth, isStudent, updateCourseProgress)
courseRoutes.delete("/deleteCourse", deleteCourse)
courseRoutes.post("/createCategory", auth, isAdmin, createCategory)
courseRoutes.get("/showAllCategories", showAllCategories)
courseRoutes.post("/getCategoryPageDetails", categoryPageDetails)
courseRoutes.post("/createRating", auth, isStudent, createRating)
courseRoutes.get("/getAverageRating", getAverageRating)
courseRoutes.get("/getReviews", getAllRatingReview)

export default courseRoutes
