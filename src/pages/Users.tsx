import React, { useEffect, useState } from "react";
import { UserService, FlightService } from "../Services/api.service";
import type { IUser, IFlight, UserDto } from "../types/api";
import { UserForm } from "../components/UserForm";

function Users() {
  const [users, setUsers] = useState<IUser[]>([]);
  const [flights, setFlights] = useState<IFlight[]>([]);
  const [editingUser, setEditingUser] = useState<IUser | null>(null);

  const loadData = async () => {
    try {
      const [uData, fData] = await Promise.all([
        UserService.getAll(),
        FlightService.getAll(),
      ]);
      setUsers(uData);
      setFlights(fData);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleUserSubmit = async (data: UserDto) => {
    try {
      const payload = {
        userName: data.userName,
        age: Number(data.age),
        country: data.country,
        flightId: Number(data.flightId),
      };

      if (editingUser) await UserService.update(editingUser.id, payload);
      else await UserService.create(payload);

      setEditingUser(null);
      loadData();
      alert("Bajarildi!");
    } catch (err: any) {
      alert("Xato: " + (err.response?.data?.message || "Xatolik yuz berdi"));
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-green-800 text-center">
        Yo'lovchilar Ro'yxati
      </h2>

      <div>
        <UserForm
          flights={flights}
          onSubmit={handleUserSubmit}
          initialData={editingUser}
          key={editingUser?.id || "new"}
        />
      </div>
      <div className="space-y-3">
        {users.map((u) => (
          <div
            key={u.id}
            className="p-4 border rounded-lg bg-green-50 shadow-sm border-l-4 border-l-green-600 flex justify-between items-center"
          >
            <div>
              <p className="font-bold text-lg">{u.userName}</p>
              <p className="text-sm text-gray-600">
                {u.country} | {u.age} yosh
              </p>
              <p className="text-xs mt-2 font-semibold text-green-700">
                ✈️ Reys: {u.flight?.flightNum || "Tayinlanmagan"}
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => setEditingUser(u)}
                className="text-blue-500 font-bold border p-1 rounded bg-white"
              >
                ✏️ EDIT
              </button>
              <button
                onClick={() => UserService.delete(u.id).then(loadData)}
                className="text-red-500 font-bold border p-1 rounded bg-white"
              >
                🗑️ DELETE
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Users;
