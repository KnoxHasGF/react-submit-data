import { useState, useRef } from "react";

const genders = [
  { label: "Male", value: "Male" },
  { label: "Female", value: "Female" },
  { label: "Others", value: "Others" }
];

const hobbiesList = [
  { label: "Music", value: "Music" },
  { label: "Movies", value: "Movies" },
  { label: "Plastic Model", value: "Plastic Model" }
];

const roles = [
  { label: "General Staff", value: "General Staff" },
  { label: "Developer", value: "Developer" },
  { label: "System Analyst", value: "System Analyst" }
];

export default function Register() {
  const [submitted, setSubmitted] = useState(false);

  const [username, setUsername] = useState("");
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [gender, setGender] = useState("");
  const [role, setRole] = useState("");
  const [hobbies, setHobbies] = useState([]);

  const hobbyRef = useRef([]);

  const onSubmit = () => {
    setSubmitted(true);
  };

  const onBack = () => {
    setSubmitted(false);
  };

  return (
    <div className="container">
      {submitted ? (
        // ✅ SUBMISSION VIEW
        <div>
          <h3>Submitted Data</h3>
          <p><b>Username:</b> {username}</p>
          <p><b>Firstname:</b> {firstname}</p>
          <p><b>Lastname:</b> {lastname}</p>
          <p><b>Gender:</b> {gender}</p>
          <p><b>Hobbies:</b> {hobbies.join(", ")}</p>
          <p><b>Role:</b> {role}</p>

          <button onClick={onBack}>Back to Form</button>
        </div>
      ) : (
        // ✅ FORM VIEW
        <div>
          <h3>Registration Form</h3>

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="text"
            placeholder="Firstname"
            value={firstname}
            onChange={(e) => setFirstname(e.target.value)}
          />

          <input
            type="text"
            placeholder="Lastname"
            value={lastname}
            onChange={(e) => setLastname(e.target.value)}
          />

          <h4>Gender</h4>
          {genders.map((item) => (
            <label key={item.value}>
              <input
                type="radio"
                name="gender"
                value={item.value}
                onChange={(e) => setGender(e.target.value)}
              />
              {item.label}
            </label>
          ))}

          <h4>Hobbies</h4>
          {hobbiesList.map((item, index) => (
            <label key={item.value}>
              <input
                type="checkbox"
                value={item.value}
                ref={(el) => (hobbyRef.current[index] = el)}
                onChange={(e) => {
                  if (e.target.checked) {
                    setHobbies((prev) => [...prev, item.value]);
                  } else {
                    setHobbies((prev) =>
                      prev.filter((h) => h !== item.value)
                    );
                  }
                }}
              />
              {item.label}
            </label>
          ))}

          <h4>Apply Role</h4>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="">-- Select Role --</option>
            {roles.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>

          <button onClick={onSubmit}>Submit</button>
        </div>
      )}
    </div>
  );
}
