const StudentList = ({ students, setEditingStudent, removeStudent }) => (
  <section className="card list-card">
    <div className="list-heading"><h2>Class roster</h2><span className="count-badge" aria-label={`${students.length} students`}>{students.length}</span></div>
    <div className="student-list">
      {students.length === 0 ? <div className="empty-state"><div className="empty-icon">✦</div><h3>Your roster is ready</h3><p>Add your first student using the form.</p></div> : students.map((student) => (
        <article className="student-row" key={student._id}>
          <div className="avatar">{student.name?.charAt(0).toUpperCase()}</div>
          <div className="student-info"><h3>{student.name}</h3><p>{student.email}</p><p className="course">{student.course}</p></div>
          <div className="row-actions" aria-label={`Actions for ${student.name}`}>
            <button type="button" className="action-button update-button" onClick={() => setEditingStudent(student)}>
              <span aria-hidden="true">✎</span> Update
            </button>
            <button type="button" className="action-button delete-button" onClick={() => removeStudent(student._id)}>
              <span aria-hidden="true">×</span> Delete
            </button>
          </div>
        </article>
      ))}
    </div>
  </section>
)

export default StudentList
