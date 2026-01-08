import React, { useState, useMemo } from "react";
import RecordList from "./components/RecordList";
import RecordFormModal from "./components/RecordFormModal";
import initialRecords from "./data/records";
import "./App.css";

function App() {
  const [records, setRecords] = useState(initialRecords);
  const [role, setRole] = useState("Admin"); // Admin | User
  const [showModal, setShowModal] = useState(false);
  const [recordToEdit, setRecordToEdit] = useState(null);

  const sortedRecords = useMemo(() => {
    const order = { High: 3, Medium: 2, Low: 1 };
    return [...records].sort((a, b) => order[b.priority] - order[a.priority]);
  }, [records]);

  const updateStatus = (id, status) => {
    setRecords((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r))
    );
  };

  const updatePriority = (id, priority) => {
    setRecords((prev) =>
      prev.map((r) => (r.id === id ? { ...r, priority } : r))
    );
  };

  const deleteRecord = (id) => {
    if (!window.confirm("Are you sure you want to delete this record?")) return;
    setRecords((prev) => prev.filter((r) => r.id !== id));
  };

  const handleSaveRecord = (newRecord) => {
    const exists = records.some((r) => r.id === newRecord.id);
    if (exists) {
      // Update
      setRecords((prev) =>
        prev.map((r) => (r.id === newRecord.id ? newRecord : r))
      );
    } else {
      // Add
      setRecords((prev) => [...prev, newRecord]);
    }
  };

  return (
    <div className="app">
      <h1>Record Management</h1>

      <div className="role-select">
        <label>Role: </label>
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option>Admin</option>
          <option>User</option>
        </select>

         {/* ➕ ADD RECORD BUTTON (HERE) */}
        {role === "Admin" && (
          <button
            className="add-record-btn"
            onClick={() => {
              setShowModal(true);
              setRecordToEdit(null);
            }}
          >
             Add Record
          </button>
        )}
      </div>

      <RecordList
        records={sortedRecords}
        role={role}
        onStatusChange={updateStatus}
        onPriorityChange={updatePriority}
        onDelete={deleteRecord}
        onEdit={(record) => { setRecordToEdit(record); setShowModal(true); }}
      />

      {/* Modal */}
      <RecordFormModal
        show={showModal}
        onClose={() => setShowModal(false)}
        onSave={handleSaveRecord}
        recordToEdit={recordToEdit}
      />
    </div>
  );
}

export default App;
