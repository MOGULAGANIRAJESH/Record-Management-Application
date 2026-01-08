import React from "react";

const RecordItem = ({ record, role, onStatusChange, onPriorityChange, onDelete }) => {
  const isClosed = record.status === "Closed";
  const isAdmin = role === "Admin";

  const statusOptions = ["Open", "In Progress", "Closed"];
  const priorityOptions = ["High", "Medium", "Low"];

  return (
    <div className={`record-card ${isClosed ? "record-closed" : ""}`}>
      <div className="record-title">{record.title}</div>
      <div className="record-category">{record.category}</div>

      {/* Priority */}
      <div className="record-priority">
        {isAdmin ? (
          <select
            value={record.priority}
            onChange={(e) => onPriorityChange(record.id, e.target.value)}
            disabled={isClosed} // Disable Priority if Closed
          >
            {priorityOptions.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        ) : (
          <span>{record.priority}</span>
        )}
      </div>

      {/* Status */}
      <div className="record-status">
        {isAdmin ? (
          <select
            value={record.status}
            onChange={(e) => onStatusChange(record.id, e.target.value)}
          >
            {statusOptions.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        ) : (
          <span>{record.status}</span>
        )}
      </div>

      {/* Delete button – only enabled when Closed */}
      {isAdmin && (
        <div className="action-row">
          <button
            className="btn-delete"
            onClick={() => onDelete(record.id)}
            disabled={!isClosed}  // Delete only clickable if Closed
            title={!isClosed ? "Can delete only when Closed" : "Delete Record"}
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
};

export default RecordItem;
