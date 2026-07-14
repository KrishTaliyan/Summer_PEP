import { useState, useEffect, useRef } from "react";

const Student = () => {
  const [student, setStudent] = useState({
    name: "",
    regid: "",
    email: "",
    age: "",
    city: "",
    role: "student",
  });

  const [submittedData, setSubmittedData] = useState([]);

  const imageRef = useRef(null);

  useEffect(() => {
    const storedData = localStorage.getItem("students");

    if (storedData) {
      setSubmittedData(JSON.parse(storedData));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(submittedData));
  }, [submittedData]);

  const handleClear = () => {
    localStorage.clear();
    setSubmittedData([]);
  };

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const image = imageRef.current.files[0];

    setSubmittedData((prev) => [
      ...prev,
      {
        ...student,
        image: image ? URL.createObjectURL(image) : "",
      },
    ]);

    setStudent({
      name: "",
      regid: "",
      email: "",
      age: "",
      city: "",
      role: "student",
    });

    imageRef.current.value = "";
  };

  return (
    <div className="min-h-screen bg-red-200 flex flex-col items-center p-8">
      <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-xl">
        <h2 className="text-3xl font-bold text-center mb-6">
          Student Details Form
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="font-semibold">Name</label>
            <input
              type="text"
              name="name"
              value={student.name}
              placeholder="Enter Your Name"
              onChange={handleChange}
              className="w-full border p-2 rounded mt-1"
            />
          </div>

          <div>
            <label className="font-semibold">Registration Number</label>
            <input
              type="number"
              name="regid"
              value={student.regid}
              placeholder="Enter Registration Number"
              onChange={handleChange}
              className="w-full border p-2 rounded mt-1"
            />
          </div>

          <div>
            <label className="font-semibold">Email</label>
            <input
              type="email"
              name="email"
              value={student.email}
              placeholder="Enter Email"
              onChange={handleChange}
              className="w-full border p-2 rounded mt-1"
            />
          </div>

          <div>
            <label className="font-semibold">Age</label>
            <input
              type="number"
              name="age"
              value={student.age}
              placeholder="Enter Age"
              onChange={handleChange}
              className="w-full border p-2 rounded mt-1"
            />
          </div>

          <div>
            <label className="font-semibold">City</label>
            <input
              type="text"
              name="city"
              value={student.city}
              placeholder="Enter City"
              onChange={handleChange}
              className="w-full border p-2 rounded mt-1"
            />
          </div>

          <div>
            <label className="font-semibold">Role</label>
            <select
              name="role"
              value={student.role}
              onChange={handleChange}
              className="w-full border p-2 rounded mt-1"
            >
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
              <option value="scholar">Scholar</option>
            </select>
          </div>

          <div>
            <label className="font-semibold">Image</label>
            <input
              type="file"
              accept="image/*"
              ref={imageRef}
              className="w-full border p-2 rounded mt-1"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
          >
            Submit
          </button>

          <button
            type="button"
            onClick={handleClear}
            className="w-full bg-red-600 text-white p-2 rounded hover:bg-red-700"
          >
            Clear Data
          </button>
        </form>
      </div>

      {submittedData.length > 0 && (
        <div className="w-full max-w-xl mt-8">
          <h2 className="text-2xl font-bold text-center mb-4">
            Student Details
          </h2>

          {submittedData.map((student, index) => (
            <div
              key={index}
              className="bg-white p-4 rounded shadow mb-4 border"
            >
              <h3 className="text-xl font-bold mb-2">
                Student {index + 1}
              </h3>

              {student.image && (
                <img
                  src={student.image}
                  alt="Student"
                  className="w-32 h-32 object-cover rounded mb-3"
                />
              )}

              <p>
                <span className="font-semibold">Name:</span> {student.name}
              </p>
              <p>
                <span className="font-semibold">Registration No:</span>{" "}
                {student.regid}
              </p>
              <p>
                <span className="font-semibold">Email:</span> {student.email}
              </p>
              <p>
                <span className="font-semibold">Age:</span> {student.age}
              </p>
              <p>
                <span className="font-semibold">City:</span> {student.city}
              </p>
              <p>
                <span className="font-semibold">Role:</span> {student.role}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Student;