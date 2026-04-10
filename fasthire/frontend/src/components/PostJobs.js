import React, { useState } from "react";
import axios from "axios";

const PostJob = () => {
  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    description: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://127.0.0.1:8000/api/jobs/", formData);
      alert("Job posted successfully!");
      setFormData({ title: "", company: "", location: "", description: "" });
    } catch (error) {
      console.error(error);
      alert("Error posting job");
    }
  };

  return (
    <div>
      <h2>Post a Job</h2>

      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Title" value={formData.title} onChange={handleChange} />
        <input name="company" placeholder="Company" value={formData.company} onChange={handleChange} />
        <input name="location" placeholder="Location" value={formData.location} onChange={handleChange} />
        <textarea name="description" placeholder="Description" value={formData.description} onChange={handleChange} />

        <button type="submit">Submit Job</button>
      </form>
    </div>
  );
};

export default PostJob;