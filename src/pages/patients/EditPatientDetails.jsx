import { useState, useEffect } from "react";
import { useParams } from "react-router";
import { useAuth } from "../../authentications/AuthContext.jsx";
import { getPatient, updatePatientDetails } from "../../api/patients.js";
import { usePath } from "../../assets/PathContext.jsx";

const EditPatientDetails = () => {
  const [error, setError] = useState(null);
  const [patient, setPatient] = useState({});
  const { patientId } = useParams();
  const { token } = useAuth();
  const { setPatientName } = usePath();

  const syncPatient = async() => {
    try {
      const patientData = await getPatient(patientId, token);
      setPatient(patientData);
    } catch(err) {
      setError(err);
    }
  };

  useEffect(() => {syncPatient()}, []);

  const tryUpdatePatient = async(formData) => {
    try {
      const data = Object.fromEntries(formData);
      console.log(`data:`, data);
      const patientData = await updatePatientDetails(patientId, data, token);
      setPatient(patientData);
      setPatientName(patientData.nickname);
    } catch(err) {
      setError(err);
    }
  };

  useEffect (() => {tryUpdatePatient()}, []);

  console.log(patient);

  return (
    <>
      <h3>Edit Patient Details Page.</h3>
      <form className="patForm" action={tryUpdatePatient}>
        <label><span>Last Name:</span>
          <input
          name="lastName"
          type="text"
          defaultValue={patient.last_name}/>
        </label>
        <label><span>Nickname:</span>
          <input
            name="nickname"
            defaultValue={patient.nickname}/>
        </label>
        <label><span>Email:</span>
          <input
            name="email"
            type="email"
            maxLength="100"
            defaultValue={patient.email}/>
        </label>
        <label><span>Line Id:</span>
          <input
            name="line_id"
            type="text"
            maxLength="50"
            defaultValue={patient.line_user_id}/>
        </label>
        <label><span>Country Code:</span>
          <input
            name="countryCode"
            maxLength="4"/>
        </label>
        <label><span>Phone Number:</span>
          <input
            name="phoneNum"
            type="tel"
            maxLength="20"
            defaultValue={patient.phone}/>
        </label>
        <button className="credsSmBtn">Submit</button>
      </form>
    </>
  )
};

export default EditPatientDetails;