import { useEffect, useState } from 'react'

const emptyStudent = { name: '', email: '', course: '' }

const StudentForm = ({ addStudent, editStudent, editingStudent }) => {
  const [student, setStudent] = useState(emptyStudent)
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    setStudent(editingStudent ?? emptyStudent)
  }, [editingStudent])

  const handleChange = (event) => {
    const { name, value } = event.target
    setStudent((currentStudent) => ({ ...currentStudent, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      if (editingStudent) {
        await editStudent(editingStudent._id, student)
      } else {
        await addStudent(student)
      }
      setStudent(emptyStudent)
    } catch (error) {
      console.error(error)
      setError(error.response?.data?.message ?? 'Could not save the student. Make sure the backend server is running.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="card form-card">
      <span className="card-label">{editingStudent ? 'Editing profile' : 'New enrollment'}</span>
      <h2>{editingStudent ? 'Update student' : 'Add a student'}</h2>
      <p>Enter their details to keep your class list current.</p>
      <form className="student-form" onSubmit={handleSubmit}>
        <div className="input-group"><label htmlFor="name">Full name</label><input id="name" type="text" name="name" placeholder="e.g. Aisha Sharma" value={student.name} onChange={handleChange} required /></div>
        <div className="input-group"><label htmlFor="email">Email address</label><input id="email" type="email" name="email" placeholder="aisha@email.com" value={student.email} onChange={handleChange} required /></div>
        <div className="input-group"><label htmlFor="course">Course</label><input id="course" type="text" name="course" placeholder="e.g. Computer Science" value={student.course} onChange={handleChange} required /></div>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="submit-button" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Saving…' : editingStudent ? 'Save changes' : 'Add to class'} <span aria-hidden="true">→</span></button>
      </form>
    </section>
  )
}

export default StudentForm
