import courseProgress from "../models/CourseProgress.js"
import SubSection from "../models/Subsection.js"


export const updateCourseProgress = async (req, res) => {
  const { courseId, subsectionId } = req.body
  const userId = req.user.id

  try {

    const subsection = await SubSection.findById(subsectionId)
    if (!subsection) {
      return res.status(404).json({ error: "Invalid subsection" })
    }

    let progress = await courseProgress.findOne({
      courseID: courseId,
      userId: userId,
    })

    if (!progress) {

      return res.status(404).json({
        success: false,
        message: "Course progress Does Not Exist",
      })
    } else {

      if (progress.completedVideos.includes(subsectionId)) {
        return res.status(400).json({ error: "Subsection already completed" })
      }

      progress.completedVideos.push(subsectionId)
    }

    await progress.save()

    return res.status(200).json({ message: "Course progress updated" })
  } catch (error) {
    console.error(error)
    return res.status(500).json({ error: "Internal server error" })
  }
}

// }