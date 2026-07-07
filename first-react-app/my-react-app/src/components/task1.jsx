import { useState } from 'react';
import './task1.css';

function StudentForm() {
  const [name, setName] = useState('');
  const [studentRegId, setStudentRegId] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const [city, setCity] = useState('');
  const [role, setRole] = useState('student');
  const [submitted, setSubmitted] = useState(null);

  const handleSubmit = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setSubmitted({ name, studentRegId, email, age, city, role });
        setName('');
        setStudentRegId('');
        setEmail('');
        setAge('');
        setCity('');
        setRole('');
  };

  return (
    <>
      <form className="student-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <label>Name: </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="form-row">
          <label>RegId: </label>
          <input
            type="text"
            value={studentRegId}
            onChange={(e) => setStudentRegId(e.target.value)}
          />
        </div>

        <div className="form-row">
          <label>Email: </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="form-row">
          <label>Age: </label>
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
        </div>
        <div className="form-row">
          <label>City: </label>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
        </div>
        <div className="form-row">
          <label>Role: </label>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="student">Student</option>
            <option value="teacher">Teacher</option>
            <option value="scholar">Scholar</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <div className="form-row">
          <button type="submit">Submit</button>
        </div>
      </form>

      <div className="student-display">
        <p><strong>Name:</strong> {submitted?.name || ''}</p>
        <p><strong>RegId:</strong> {submitted?.studentRegId || ''}</p>
        <p><strong>Email:</strong> {submitted?.email || ''}</p>
        <p><strong>Age:</strong> {submitted?.age || ''}</p>
        <p><strong>City:</strong> {submitted?.city || ''}</p>
        <p><strong>Role:</strong> {submitted?.role || ''}</p>
      </div>
      <p></p></>
  );
}

export default StudentForm;
