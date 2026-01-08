import React from "react";
import RecordItem from "./RecordItem";

const RecordList = ({ records, role, onStatusChange, onPriorityChange, onDelete }) => {
  const isAdmin = role === "Admin";
  return (
    <div className="record-list">
      {/* Header */}
      <div className="record-header">
        <div>Title</div>
        <div>Category</div>
        <div>Priority</div>
        <div>Status</div>
        {/* <div>Actions</div> */}
        {isAdmin && <div>Actions</div>} {/*  HIDDEN FOR USER */}
      </div>

      {/* Records */}
      {records.length === 0 ? (
        <p>No records found.</p>
      ) : (
        records.map((record) => (
          <RecordItem
            key={record.id}
            record={record}
            role={role}
            onStatusChange={onStatusChange}
            onPriorityChange={onPriorityChange}
            onDelete={onDelete}
          />
        ))
      )}
    </div>
  );
};

export default RecordList;
