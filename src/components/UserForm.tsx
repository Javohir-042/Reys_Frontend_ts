import { useForm } from "react-hook-form";
import { useEffect } from "react";
import type { UserDto, IFlight, IUser } from "../types/api";

interface Props {
  flights: IFlight[];
  onSubmit: (data: UserDto) => void;
  initialData?: IUser | null;
}

export const UserForm = ({ flights, onSubmit, initialData }: Props) => {
  const { register, handleSubmit, reset } = useForm<UserDto>();

  useEffect(() => {
    if (initialData) {
      reset({
        userName: initialData.userName,
        age: initialData.age,
        country: initialData.country,
        flightId: initialData.flightId,
      });
    } else {
      reset({ userName: "", age: 0, country: "", flightId: 0 });
    }
  }, [initialData, reset]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white p-6 rounded-xl shadow-lg border space-y-4 mb-10"
    >
      <h2 className="text-xl font-bold text-green-800 border-b pb-2">
        {initialData ? "📝 Yo'lovchini tahrirlash" : "🎫 Yo'lovchi qo'shish"}
      </h2>

      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-700">
          Ism sharifi
        </label>
        <input
          {...register("userName", { required: true })}
          placeholder="Ism sharif"
          className="border p-2.5 w-full rounded-lg outline-none focus:ring-2 focus:ring-green-500"
        />

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Yoshi
            </label>
            <input
              type="number"
              {...register("age", { required: true, min: 1 })}
              className="border p-2.5 w-full rounded-lg"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Davlat
            </label>
            <input
              {...register("country", { required: true })}
              placeholder="Davlat"
              className="border p-2.5 w-full rounded-lg"
            />
          </div>
        </div>

        <label className="block text-sm font-medium text-gray-700">
          Reysni tanlang
        </label>
        <select
          {...register("flightId", { required: true })}
          className="border p-2.5 w-full rounded-lg bg-gray-50"
        >
          <option value="">-- Tanlang --</option>
          {flights.map((f) => (
            <option key={f.id} value={f.id}>
              {f.flightNum} | {f.flightCompany}
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        className={`w-full text-white font-bold py-3 rounded-lg transition ${
          initialData
            ? "bg-orange-500 hover:bg-orange-600"
            : "bg-green-600 hover:bg-green-700"
        }`}
      >
        {initialData ? "O'zgarishni saqlash" : "Biletni tasdiqlash"}
      </button>
    </form>
  );
};
