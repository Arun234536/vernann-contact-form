import { useState } from "react";
import axios from "axios";

export default function ContactForm() {

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: ""
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateEmail = (email) => {
    return /\S+@\S+\.\S+/.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.email || !formData.message) {
      setStatus("Please fill all fields.");
      return;
    }

    if (!validateEmail(formData.email)) {
      setStatus("Please enter a valid email.");
      return;
    }

    try {
      const response = await axios.post("https://vernanbackend.ezlab.in/api/contact-us/", formData);
      if (response.status === 200 || response.status === 201) {
        setStatus("Form Submitted");
      }
    } catch (error) {
      setStatus("Something went wrong.");
    }
  };

  return (
    <div className="form-container">

      <form onSubmit={handleSubmit}>
        <h2>Contact Us</h2>

        <input type="text" name="name" placeholder="Full Name"
          value={formData.name} onChange={handleChange} />

        <input type="text" name="phone" placeholder="Phone Number"
          value={formData.phone} onChange={handleChange} />

        <input type="email" name="email" placeholder="Email Address"
          value={formData.email} onChange={handleChange} />

        <textarea name="message" placeholder="Message"
          value={formData.message} onChange={handleChange}></textarea>

        <button type="submit">Submit</button>

        {status && <p>{status}</p>}
      </form>
    </div>
  );
}
