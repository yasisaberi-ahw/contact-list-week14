import React, { useState, useEffect } from "react";

function ContactForm({ onAddContact, editingContact }) {
 const [firstName, setFirstName] = useState(editingContact ? editingContact.firstName : "");
const [lastName, setLastName] = useState(editingContact ? editingContact.lastName : "");
const [email, setEmail] = useState(editingContact ? editingContact.email : "");
const [job, setJob] = useState(editingContact ? editingContact.job : "");
const [phone, setPhone] = useState(editingContact ? editingContact.phone : "");

useEffect(() => {
  if (editingContact) {
    setFirstName(editingContact.firstName);
    setLastName(editingContact.lastName);
    setEmail(editingContact.email);
    setJob(editingContact.job);
    setPhone(editingContact.phone);
  }
}, [editingContact]);

  const [errors, setErrors] = useState({
firstName:"",
lastName:"",
email:"",
job:"",
phone:"",
  });

const validateField = (name, value) => {
  switch (name) {
    case "firstName":
    case "lastName":
      if (!value.trim()) return "This field is required.";
      if (value.length < 3) return "Must be at least 2 characters.";
      if (!/^[A-Za-z\s]+$/.test(value)) return "Only letters are allowed.";
      return "";
    case "email":
      const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
      if (!value.trim()) return "Email is required.";
      if (!emailPattern.test(value)) return "Invalid email address.";
      return "";
    case "job":
      if (!value.trim()) return "Job title is required.";
      if (!/^[A-Za-z\s]+$/.test(value)) return "Only letters are allowed.";
      return "";
    case "phone":
      const phonePattern = /^\d{10,14}$/;
      if (!value.trim()) return "Phone number is required.";
      if (!phonePattern.test(value)) return "Invalid phone number.";
      return "";
    default:
      return "";
  }
};
const handleSubmit = (e) =>{
  e.preventDefault();

  const newErrors = {
  firstName: validateField("firstName", firstName),
  lastName: validateField("lastName", lastName),
  email: validateField("email", email),
  job: validateField("job", job),
  phone: validateField("phone", phone),
};



setErrors(newErrors);
const hasError = Object.values(newErrors).some((err) => err !== "");
if (hasError) return;

 onAddContact({
  id: editingContact ? editingContact.id : Date.now(),
  firstName,
  lastName,
  email,
  job,
  phone
});

    setFirstName("");
    setLastName("");
    setEmail("");
  };

  return (
    <form onSubmit={handleSubmit}>

      <input
        type="text"
        placeholder="First Name"
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
              />
     {errors.firstName && <p style=
     {{ color: 'red' }}>{errors.firstName}</p>}

      <input
        type="text"
        placeholder="Last Name"
        value={lastName}
        onChange={(e) => setLastName(e.target.value)}
      />
{errors.lastName && <p style=
{{ color: 'red' }}>{errors.lastName}</p>}

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
{errors.email && <p style=
{{ color: 'red' }}>{errors.email}</p>}

        <input
        type="text"
        placeholder="Job"
        value={job}
        onChange={(e) => setJob(e.target.value)}
      />
{errors.job && <p style=
{{ color: 'red' }}>{errors.job}</p>}

        <input
        type="tel"
        placeholder="Phone"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />
      {errors.phone && <p style=
      {{ color: 'red' }}>{errors.phone}</p>}

      <button type="submit">Add Contact</button>
    </form>
  );
}

export default ContactForm;