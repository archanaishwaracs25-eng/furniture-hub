import React, { useState } from 'react';

const AddProductForm = ({ onAdd, onCancel, initial }) => {
  const [form, setForm] = useState({
    name: '',
    description: '',
    category: '',
    price: '',
    discount: '',
    location: '',
    stock: '',
    material: '',
    image: '' // can be an http(s) url or a data URL from an uploaded file
  });

  const [preview, setPreview] = useState('');

  // If an initial product is provided (editing), populate the form
  React.useEffect(() => {
    if (initial) {
      setForm({
        name: initial.name || '',
        description: initial.description || '',
        category: initial.category || '',
        price: initial.price || '',
        discount: initial.discount || '',
        location: initial.location || '',
        stock: initial.stock || '',
        material: initial.material || '',
        image: initial.image || ''
      });
      setPreview(initial.image || '');
    }
  }, [initial]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (name === 'image') {
      setPreview(value);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    // Read file as data URL so it can be used as img src and persisted to localStorage
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      setForm(prev => ({ ...prev, image: dataUrl }));
      setPreview(dataUrl);
    };
    reader.readAsDataURL(file);
  };

  const handleClearImage = () => {
    setForm(prev => ({ ...prev, image: '' }));
    setPreview('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Basic validation
    if (!form.name.trim()) return alert('Product name is required');
    if (!form.category.trim()) return alert('Category is required');
    if (!form.price || Number(form.price) <= 0) return alert('Please enter a valid price');

    // Preserve id if editing
    const out = {
      ...(initial && initial.id ? { id: initial.id } : {}),
      name: form.name,
      description: form.description,
      category: form.category,
      price: String(Number(form.price).toFixed(2)),
      discount: form.discount ? String(form.discount) : '',
      location: form.location,
      stock: form.stock ? Number(form.stock) : 0,
      material: form.material,
      image: form.image
    };

    onAdd(out);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Name</label>
          <input name="name" value={form.name} onChange={handleChange} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Category</label>
          <input name="category" value={form.category} onChange={handleChange} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Price</label>
          <input name="price" value={form.price} onChange={handleChange} type="number" step="0.01" className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Discount (%)</label>
          <input name="discount" value={form.discount} onChange={handleChange} type="number" className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Stock</label>
          <input name="stock" value={form.stock} onChange={handleChange} type="number" className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Location</label>
          <input name="location" value={form.location} onChange={handleChange} className="w-full p-2 border rounded" />
        </div>

        {/* Image can be provided as a URL or uploaded as a local file */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700">Image URL (or upload below)</label>
          <input name="image" value={form.image} onChange={handleChange} className="w-full p-2 border rounded" placeholder="https://... or leave blank if uploading" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Upload Image (optional)</label>
          <input type="file" accept="image/*" onChange={handleFileChange} className="w-full p-1" />
        </div>

        <div className="flex items-center gap-3">
          {preview ? (
            <div className="flex items-center gap-3">
              <img src={preview} alt="preview" className="w-24 h-24 object-cover rounded border" />
              <button type="button" onClick={handleClearImage} className="px-2 py-1 border rounded">Clear</button>
            </div>
          ) : (
            <div className="text-sm text-gray-500">No image selected</div>
          )}
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700">Material</label>
          <input name="material" value={form.material} onChange={handleChange} className="w-full p-2 border rounded" />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700">Description</label>
          <textarea name="description" value={form.description} onChange={handleChange} rows="3" className="w-full p-2 border rounded" />
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <button type="button" onClick={onCancel} className="px-4 py-2 border rounded">Cancel</button>
        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Add Product</button>
      </div>
    </form>
  );
};

export default AddProductForm;
