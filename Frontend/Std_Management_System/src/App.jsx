import { useEffect, useState } from 'react'
import StudentForm from './Component/studentForm.jsx'
import StudentList from './Component/studentList.jsx'
import {
  createStudent,
  getStudent,
  updateStudent,
  DeleteStudent,
} from './services/StudentService.js'

const App = () => {
  const [students, setStudents] = useState([])
  const [editingStudent, setEditingStudent] = useState(null)

  const fetchStudents = async () => {
    const response = await getStudent()
    setStudents(response.data.data ?? [])
  }

  useEffect(() => {
    fetchStudents().catch(console.error)
  }, [])

  const addStudent = async (student) => {
    await createStudent(student)
    await fetchStudents()
  }

  const editStudent = async (id, student) => {
    await updateStudent(id, student)
    setEditingStudent(null)
    await fetchStudents()
  }

  const removeStudent = async (id) => {
    await DeleteStudent(id)
    if (editingStudent?._id === id) {
      setEditingStudent(null)
    }
    await fetchStudents()
  }

  return (
    <main className="app-shell">
      <div className="dashboard">
        <header className="hero-header">
          <p className="eyebrow">Student management</p>
          <h1>Keep every learner on track.</h1>
          <p>A bright, simple space to grow your class community.</p>
        </header>
        <div className="dashboard-grid">
          <StudentForm addStudent={addStudent} editStudent={editStudent} editingStudent={editingStudent} />
          <StudentList students={students} setEditingStudent={setEditingStudent} removeStudent={removeStudent} />
        </div>
      </div>
    </main>
  )
}

export default App
