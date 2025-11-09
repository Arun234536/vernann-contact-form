import React, { useState } from "react";
import axios from "axios";

function App() {
  const [formData, setFormData] = useState({ name:"", email:"", phone:"", message:"" });
  const [status, setStatus] = useState("");
  const [errors, setErrors] = useState({});

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const validate = () => {
    let temp = {};
    if(!formData.name) temp.name="Name required";
    if(!formData.email) temp.email="Email required";
    else if(!/\S+@\S+\.\S+/.test(formData.email)) temp.email="Invalid email";
    if(!formData.phone) temp.phone="Phone required";
    if(!formData.message) temp.message="Message required";
    setErrors(temp);
    return Object.keys(temp).length===0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(!validate()) return;
    try{
      const res = await axios.post("https://vernanbackend.ezlab.in/api/contact-us/", formData);
      if(res.status===200 || res.status===201){
        setStatus("Form Submitted!");
        setFormData({ name:"", email:"", phone:"", message:"" });
        setErrors({});
      }
    }catch{
      setStatus("Error submitting form");
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-start px-4 py-10">

      {/* Removed left purple blob */}

      {/* Navbar */}
      <nav className="w-full max-w-6xl flex justify-between items-center py-4 mb-10">
        <div className="text-2xl font-bold text-purple-700">Coder</div>
        <div className="space-x-6">
          <a href="#about" className="text-gray-700 hover:text-purple-700 font-semibold transition-colors duration-300">About</a>
          <a href="#contact" className="text-gray-700 hover:text-purple-700 font-semibold transition-colors duration-300">Contact</a>
        </div>
      </nav>

      {/* About Section */}
      <section id="about" className="text-center max-w-3xl mb-12">
        <h1 className="text-4xl font-bold mb-3 text-purple-700">Welcome to Coder</h1>
        <p className="text-gray-700 text-lg">
          We build interactive web applications with React and Tailwind. Connect with us through the form below.
        </p>
      </section>

      {/* Contact Form */}
      <form id="contact" onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-md w-full max-w-md flex flex-col space-y-4">
        <h2 className="text-2xl font-bold text-center text-purple-700 mb-4">Contact Us</h2>

        {["name","email","phone"].map((field, idx)=>(
          <div className="flex flex-col" key={idx}>
            <label className="mb-1 font-medium text-gray-700">
              {field==="name"?"Full Name":field.charAt(0).toUpperCase()+field.slice(1)}
            </label>
            <input
              type={field==="email"?"email":"text"}
              name={field}
              value={formData[field]}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
            {errors[field] && <p className="text-red-500 text-sm mt-1">{errors[field]}</p>}
          </div>
        ))}

        <div className="flex flex-col">
          <label className="mb-1 font-medium text-gray-700">Message</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows="4"
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
          {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
        </div>

        <button type="submit" className="bg-purple-600 text-white font-semibold py-2 rounded-md hover:bg-purple-700 transition-colors">Submit</button>

        {status && <p className="text-center text-green-600 font-medium mt-2">{status}</p>}
      </form>

      {/* Footer */}
      <footer className="mt-12 py-6 text-center text-gray-600 text-sm">
        &copy; {new Date().getFullYear()} Coder. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
