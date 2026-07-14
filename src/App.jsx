import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState(() => {
    const data = localStorage.getItem("students");
    return data ? JSON.parse(data) : [];
  });

  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");

  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !department || !age || !email) {
      alert("Please fill all fields");
      return;
    }

    if (editId) {
      setStudents(
        students.map((student) =>
          student.id === editId
            ? { ...student, name, department, age, email }
            : student
        )
      );
      setEditId(null);
    } else {
      const newStudent = {
        id: Date.now(),
        name,
        department,
        age,
        email,
      };
      setStudents([...students, newStudent]);
    }

    setName("");
    setDepartment("");
    setAge("");
    setEmail("");
  };

  const handleEdit = (student) => {
    setEditId(student.id);
    setName(student.name);
    setDepartment(student.department);
    setAge(student.age);
    setEmail(student.email);
  };

  const handleDelete = (id) => {
    setStudents(students.filter((student) => student.id !== id));
  };

  const clearAll = () => {
    if (window.confirm("Delete all students?")) {
      setStudents([]);
    }
  };

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.department.toLowerCase().includes(search.toLowerCase()) ||
      student.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Student Management Dashboard</h1>

      <h4>Developed by Mohamed Pattani Mydeen</h4>

      <h3>Total Students : {filteredStudents.length}</h3>

      <input
        className="search"
        type="text"
        placeholder="Search Student..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        />

        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button type="submit">
          {editId ? "Update Student" : "Add Student"}
        </button>
      </form>

      <button className="clear" onClick={clearAll}>
        Clear All Students
      </button>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Department</th>
            <th>Age</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredStudents.length === 0 ? (
            <tr>
              <td colSpan="5">No Students Found</td>
            </tr>
          ) : (
            filteredStudents.map((student) => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.department}</td>
                <td>{student.age}</td>
                <td>{student.email}</td>
                <td>
                  <button
                    className="edit"
                    onClick={() => handleEdit(student)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete"
                    onClick={() => handleDelete(student.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;