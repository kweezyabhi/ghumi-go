import { createContext, useContext, useMemo, useState } from "react";
import { ROLES, initialUsers } from "../types";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(initialUsers);
  const [currentUserId, setCurrentUserId] = useState("u1");

  const currentUser =
    users.find((user) => user.id === currentUserId) || null;

  const loginAs = (role) => {
    const existingUser = users.find((user) => user.role === role);

    if (existingUser) {
      setCurrentUserId(existingUser.id);
    }
  };

  const updateUser = (userId, updates) => {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === userId
          ? {
              ...user,
              ...updates
            }
          : user
      )
    );
  };

  const addUser = (user) => {
    setUsers((prev) => [...prev, user]);
    setCurrentUserId(user.id);
  };

  const value = useMemo(
    () => ({
      users,
      currentUser,
      loginAs,
      updateUser,
      addUser,

      isRenter: currentUser?.role === ROLES.RENTER,
      isHost: currentUser?.role === ROLES.HOST,
      isAdmin: currentUser?.role === ROLES.ADMIN
    }),
    [users, currentUser]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}