import React, { useState, useEffect } from "react";

const RecordFormModal = ({ show, onClose, onSave, recordToEdit }) => {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [status, setStatus] = useState("Open");
  const [error, setError] = useState("");

  // If editing, populate fields
  useEffect(() => {
    if (recordToEdit) {
      setTitle(recordToEdit.title);
      setCategory(recordToEdit.category);
      setPriority(recordToEdit.priority);
      setStatus(recordToEdit.status);
    } else {
      setTitle("");
      setCategory("");
      setPriority("Medium");
      setStatus("Open");
    }
    setError("");
  }, [recordToEdit, show]);

  const handleSave = () => {
    if (!title.trim()) {
      setError("Title is required");
      return;
    }

    const newRecord = {
      id: recordToEdit ? recordToEdit.id : Date.now(),
      title,
      category,
      priority,
      status,
    };

    onSave(newRecord);
    onClose();
  };

  if (!show) return null; // Hide modal if not visible

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>{recordToEdit ? "Edit Record" : "Add Record"}</h2>

        <label>Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label>Category</label>
        <input
          type="text"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <label>Priority</label>
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <label>Status</label>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option>Open</option>
          <option>In Progress</option>
          <option>Closed</option>
        </select>

        {error && <p className="error">{error}</p>}

        <div className="modal-actions">
          <button onClick={handleSave}>{recordToEdit ? "Update" : "Add"}</button>
          <button className="btn-cancel" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default RecordFormModal;
