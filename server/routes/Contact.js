import { Router } from "express"
import { contactUsController } from "../controllers/ContactUs.js"
const contactUsRoute = Router()


contactUsRoute.post("/contact", contactUsController)

export { contactUsRoute }
