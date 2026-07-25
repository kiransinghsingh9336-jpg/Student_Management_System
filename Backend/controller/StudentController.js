import Student from "../model/StudentModel.js";

export const createstd = async (req, res) => {
    try {
        const { name, email, course } = req.body
        if (!name?.trim() || !email?.trim() || !course?.trim()) {
          return res.status(400).json({ success: false, message: 'Name, email, and course are required.' })
        }

        const result = await Student.create({
          name: name.trim(),
          email: email.trim().toLowerCase(),
          course: course.trim(),
        })
        res.status(201).json({
            success:true,
            message:'student is created',
            data:result
          })
        }
        catch (error) {
        res.status(error.code === 11000 ? 409 : 500).json({
            success:false,
            message: error.code === 11000 ? 'A student with this email already exists.' : error.message
        })
    }

}  
export const findstd=async(req,res)=>{
    try {
        const result= await Student.find()
        res.status(200).json({
            success:true,
            message:'student is found',
            data:result
          })
        }
        catch (error) {
        res.status(500).json({
            success:false,
            message:error.message
        })
    }

} 
export const findstdbyId=async(req,res)=>{
    try {
        const result= await Student.findById(req.params.id)
        if (!result) {
            return res.status(404).json({
            success:false,
            message:'student not found',
          })
        }  
        res.status(200).json({
          success:true,
          message:'student is found',
          data: result,
          })
        
        }
        catch (error) {
        res.status(500).json({
            success:false,
            message:error.message
        })
    }

}

// Update Student
export const updated = async (req, res) => {
  try {
    const result = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Student not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Student updated successfully",
      data: result
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
}

// Delete Student
export const deletestd = async (req, res) => {
  try {
    const result = await Student.findByIdAndDelete(req.params.id);

    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Student not found"
      })
    }

    res.status(200).json({
      success: true,
      message: "Student deleted successfully",
      data: result
    })

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
}






























