import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { useAuth } from "../../authentications/AuthContext.jsx";
import { getPatient, updatePatientDetails } from "../../api/patients.js";
import { usePath } from "../../assets/PathContext.jsx";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";

const EditPatientDetails = () => {
  const [error, setError] = useState(null);
  const [patient, setPatient] = useState({});
  const { clientId, serviceId, patientId } = useParams();
  const navigate = useNavigate();
  const { token } = useAuth();
  const { setPatientName } = usePath();
  const [phone, setPhone] = useState("");

  const syncPatient = async() => {
    try {
      const patientData = await getPatient(patientId, token);
      setPatient(patientData);
      setPhone(patientData.phone === "+1 " || patientData.phone === "null" ?  "" : patientData.phone);
    } catch(err) {
      setError(err);
    }
  };

  useEffect(() => {syncPatient()}, []);

  const tryUpdatePatient = async(formData) => {
    try {
      const data = Object.fromEntries(formData);
      const patientData = await updatePatientDetails(patientId, data, token);
      setPatient(patientData);
      setPatientName(patientData.nickname);
      alert(`Patient's information has been updated for ${patientData.nickname}.`)
      navigate(`/home/${clientId}/service/${serviceId}/patient/${patientId}`);
    } catch(err) {
      setError(err);
    }
  };

  useEffect (() => {tryUpdatePatient()}, []);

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
            defaultValue={patient.email !== "null" ? patient.email : ""}/>
        </label>
        <label><span>Line Id:</span>
          <input
            name="line_id"
            type="text"
            maxLength="50"
            defaultValue={patient.line_user_id === "null" || patient.line_user_id === "undefined" ? "" : patient.line_user_id}/>
        </label>
        <label><span>Phone Number:</span>
          <PhoneInput 
            name="phone"
            value={phone}
            onChange={setPhone}/>
        </label>
        <button className="credsSmBtn">Submit</button>
      </form>
    </>
  )
};

export default EditPatientDetails;