import { useState } from "react";

const initialForm = {
  name: "",
  image: "",
  price: "",
  description: "",
  email: "",
};

function ProductForm() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = "Name is required.";
    if (!formData.image.trim()) nextErrors.image = "Image is required.";
    if (!formData.price.trim()) {
      nextErrors.price = "Price is required.";
    } else if (Number(formData.price) < 0) {
      nextErrors.price = "Price cannot be less than 0.";
    }
    if (!formData.description.trim()) {
      nextErrors.description = "Description is required.";
    }
    if (!formData.email.trim()) {
      nextErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = "Invalid email format.";
    }

    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    alert(JSON.stringify(formData, null, 2));
  }

  return (
    <form className="post-form" onSubmit={handleSubmit} noValidate>
      <h1>Create Product Form</h1>

      <div className="input-container">
        <label htmlFor="name">Name</label>
        <input id="name" name="name" value={formData.name} onChange={handleChange} placeholder="Enter name here" />
        {errors.name && <p role="alert">{errors.name}</p>}
      </div>

      <div className="input-container">
        <label htmlFor="image">Image Url</label>
        <input id="image" name="image" value={formData.image} onChange={handleChange} placeholder="Enter image url here" />
        {errors.image && <p role="alert">{errors.image}</p>}
      </div>

      <div className="input-container">
        <label htmlFor="price">Price</label>
        <input id="price" name="price" type="number" value={formData.price} onChange={handleChange} placeholder="Enter price here" />
        {errors.price && <p role="alert">{errors.price}</p>}
      </div>

      <div className="input-container">
        <label htmlFor="description">Description</label>
        <textarea id="description" name="description" value={formData.description} onChange={handleChange} placeholder="Enter description here" rows={4} cols={30} />
        {errors.description && <p role="alert">{errors.description}</p>}
      </div>

      <div className="input-container">
        <label htmlFor="email">User&apos;s email</label>
        <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="Enter your email here" />
        {errors.email && <p role="alert">{errors.email}</p>}
      </div>

      <div className="form-actions">
        <button type="submit">Create</button>
      </div>
    </form>
  );
}

export default ProductForm;