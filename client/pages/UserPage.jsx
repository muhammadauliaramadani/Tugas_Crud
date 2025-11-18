import { useState } from "react";
import UserForm from "../components/UserForm";
import UserList from "../components/UserList";

const UserPage = () => {
  const [editingUser, setEditingUser] = useState(null);
  const [refresh, setRefresh] = useState(0);

  const handleSuccess = () => {
    setEditingUser(null);
    setRefresh((prev) => prev + 1);
  };

  return (
    <div className="container mt-4">
      <h1 className="mb-4">User Management</h1>
      <UserForm user={editingUser} onSuccess={handleSuccess} />
      <UserList key={refresh} onEdit={setEditingUser} />
    </div>
  );
};

export default UserPage;
