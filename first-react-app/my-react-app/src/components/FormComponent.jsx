import { useState } from "react";

function StudentData() {

    const [name, setName] = useState('');
    const [studentRegId, setStudentRegId] = useState('');
    const [email, setEmail] = useState('');
    const [age, setAge] = useState('');
    const [city, setCity] = useState('');
    const [role, setRole] = useState('');

    const [result, setResult] = useState([]);


    function student(){
        const studentData = {
            name,
            studentRegId,
            email,
            age,
            city,
            role
        }

        setResult((prev)=>[...prev, studentData]);
        setName('');
        setStudentRegId('');
        setEmail('');
        setAge('');
        setCity('');
        setRole('');
    }

    return (
        <div>
            <p>Student Form</p>
            <input type="text" placeholder="Enter your Name"
                value={name} onChange={e => setName(e.target.value)}
            />
            <input type="text" placeholder="Registration Id"
                value={studentRegId} onChange={e => setStudentRegId(e.target.value)}
            />
            <input type="email" placeholder="Email"
                value={email} onChange={e => setEmail(e.target.value)} required
            />
            <input type="number" placeholder="Age"
                value={age} onChange={e => setAge(e.target.value)}
            />
            <input type="text" placeholder="City Name"
                value={city} onChange={e => setCity(e.target.value)}
            />
            <select name="" id=""
                value={role} onChange={e => setRole(e.target.value)}>
                <option value="teacher">Teacher</option>
                <option value="student">Student</option>
                <option value="scholar">Scholar</option>
            </select>

            <button onClick={student}>Add Details</button>

            {result.length > 0 && (
                <div className="result-container">
                    <h2>Submitted Form</h2>
                    {result.map((item,index)=>(
                        <div key={index} className="result-item">
                            <h3>Entry {index+1}</h3>
                            <p><strong>Name:</strong>{item.name}</p>
                            <p><strong>Registration No.:</strong>{item.studentRegId}</p>
                            <p><strong>Email:</strong>{item.email}</p>
                            <p><strong>Age:</strong>{item.age}</p>
                            <p><strong>City:</strong>{item.city}</p>
                            <p><strong>Role:</strong>{item.role}</p>
                        </div>
                    ))}
                </div>
            )}

        </div>
    )
}

export default StudentData;