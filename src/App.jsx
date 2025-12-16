import React, { useState } from "react";
import "./Form.css";

const ValidationForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    address: "",
    pincode: "",
    email: "",
    dob: "",
    district: "",
    gender: "",
    skills: {
      skill1: false,
      skill2: false,
      skill3: false,
    },
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleGenderChange = (e) => {
    setFormData({ ...formData, gender: e.target.value });
  };

  const handleSkillsChange = (e) => {
    setFormData({
      ...formData,
      skills: { ...formData.skills, [e.target.name]: e.target.checked },
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // 
    let newErrors = {};

    if (!formData.name || !/^[A-Za-z\s]+$/.test(formData.name))
      newErrors.name = "Please enter a valid name .";

    if (!/^[0-9]{10}$/.test(formData.mobile))
      newErrors.mobile = "Enter a valid 10-digit mobile number.";

    if (!formData.address)
      newErrors.address = "Address cannot be empty.";

    if (!/^[0-9]{6}$/.test(formData.pincode))
      newErrors.pincode = "Enter a valid 6-digit pincode.";

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email))
      newErrors.email = "Enter a valid email address.";

    if (!formData.dob)
      newErrors.dob = "Please select your date of birth.";
    else if (new Date(formData.dob) > new Date())
      newErrors.dob = "DOB cannot be a future date.";

    if (!formData.gender)
      newErrors.gender = "Please select your gender.";

    if (!formData.district)
      newErrors.district = "Please select your district.";

    if (
      !formData.skills.skill1 &&
      !formData.skills.skill2 &&
      !formData.skills.skill3
    )
      newErrors.skills = "Select at least one skill.";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    alert("✅ Form submitted successfully!");
    setErrors({});
    setFormData({
      name: "",
      mobile: "",
      address: "",
      pincode: "",
      email: "",
      dob: "",
      district: "",
      gender: "",
      skills: { skill1: false, skill2: false, skill3: false },
    });
  };
return (
  <div className="container">
    <h2> Validation Form</h2>

    <form className="forms" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Name</label>
        <input name="name" value={formData.name} onChange={handleChange} placeholder="Enter Name" />
        <p className="error">{errors.name}</p>
      </div>

      <div className="form-group">
        <label>Mobile</label>
        <input name="mobile" value={formData.mobile} onChange={handleChange} placeholder="Enter Mobile" />
        <p className="error">{errors.mobile}</p>
      </div>

      <div className="form-group">
        <label>Address</label>
        <input name="address" value={formData.address} onChange={handleChange} placeholder="Enter Address" />
        <p className="error">{errors.address}</p>
      </div>

      <div className="form-group">
        <label>Pincode</label>
        <input name="pincode" value={formData.pincode} onChange={handleChange} placeholder="Enter Pincode" />
        <p className="error">{errors.pincode}</p>
      </div>

      <div className="form-group">
        <label>Email</label>
        <input name="email" value={formData.email} onChange={handleChange} placeholder="Enter Email" />
        <p className="error">{errors.email}</p>
      </div>

      <div className="form-group">
        <label>Date of Birth</label>
        <input type="date" name="dob" value={formData.dob} onChange={handleChange} />
        <p className="error">{errors.dob}</p>
      </div>

      <div className="form-group">
        <label>Gender</label>
        <div className="radio-group">
          <label><input type="radio" name="gender" value="male" onChange={handleGenderChange} checked={formData.gender === "male"} /> Male</label>
          <label><input type="radio" name="gender" value="female" onChange={handleGenderChange} checked={formData.gender === "female"} /> Female</label>
        </div>
        <p className="error">{errors.gender}</p>
      </div>

      <div className="form-group">
        <label>District</label>
        <select name="district" value={formData.district} onChange={handleChange}>
          <option value="">Select District</option>
          <option value="Chennai">Chennai</option>
          <option value="Madurai">Madurai</option>
        </select>
        <p className="error">{errors.district}</p>
      </div>

      <div className="form-group">
        <label>Skills</label>
        <div className="checkbox-group">
          <label><input type="checkbox" name="skill1" checked={formData.skills.skill1} onChange={handleSkillsChange} /> Skill 1</label>
          <label><input type="checkbox" name="skill2" checked={formData.skills.skill2} onChange={handleSkillsChange} /> Skill 2</label>
          <label><input type="checkbox" name="skill3" checked={formData.skills.skill3} onChange={handleSkillsChange} /> Skill 3</label>
        </div>
        <p className="error">{errors.skills}</p>
      </div>

      <button type="submit" className="submit-btn">Submit</button>
    </form>
  </div>
);

}
export default ValidationForm;



