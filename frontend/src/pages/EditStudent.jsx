
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import StudentForm from "../components/StudentForm";
import {
  getStudentById,
  updateStudent
} from "../services/student.service";

export default function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getStudentById(id)
      .then(setStudent)
      .catch((err) => setError(err.message));
  }, [id]);

  async function handleUpdate(data) {
    try {
      await updateStudent(id, data);
      navigate("/students");
    } catch (err) {
      setError(err.message);
    }
  }

  if (error) return <p>{error}</p>;
  if (!student) return <p>Loading student...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-5">
        Edit Student
      </h1>
      <StudentForm
        initialData={student}
        onSubmit={handleUpdate}
      />
    </div>
  );
}
