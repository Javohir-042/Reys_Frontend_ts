import { useForm } from "react-hook-form";
import { useEffect } from "react";
import type { FlightDto, IFlight } from "../types/api";

interface Props {
  onSubmit: (data: FlightDto) => void;
  initialData?: IFlight | null;
  onCancel: () => void; // Bekor qilish funksiyasi qo'shildi
}

export const FlightForm = ({ onSubmit, initialData, onCancel }: Props) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FlightDto>();

  useEffect(() => {
    if (initialData) {
      reset({
        flightNum: initialData.flightNum,
        flightCompany: initialData.flightCompany,
        departureTime: initialData.departureTime.slice(0, 16),
        arrivalTime: initialData.arrivalTime.slice(0, 16),
      });
    } else {
      reset({
        flightNum: "",
        flightCompany: "",
        departureTime: "",
        arrivalTime: "",
      });
    }
  }, [initialData, reset]);

  return (
    <form
      onSubmit={handleSubmit((data) => {
        onSubmit(data);
        reset(); // Formani tozalash
      })}
      className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 space-y-4 mb-10"
    >
      <h2 className="text-xl font-bold text-blue-800 border-b pb-2">
        {initialData ? "✈️ Reysni tahrirlash" : "✈️ Yangi reys yaratish"}
      </h2>

      <div className="space-y-4">
        <div>
          <label className="text-sm font-semibold text-gray-600">
            Reys raqami
          </label>
          <input
            {...register("flightNum", { required: "Reys raqami shart" })}
            placeholder="HY-301"
            className="w-full border p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
          {errors.flightNum && (
            <span className="text-red-500 text-xs">
              {errors.flightNum.message}
            </span>
          )}
        </div>

        <div>
          <label className="text-sm font-semibold text-gray-600">
            Aviakompaniya
          </label>
          <input
            {...register("flightCompany", { required: "Kompaniya nomi shart" })}
            placeholder="Uzbekistan Airways"
            className="w-full border p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <input
            type="datetime-local"
            {...register("departureTime", { required: true })}
            className="w-full border p-2 rounded-lg text-sm"
          />
          <input
            type="datetime-local"
            {...register("arrivalTime", { required: true })}
            className="w-full border p-2 rounded-lg text-sm"
          />
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition duration-200 shadow-md"
      >
        {initialData ? "O'zgarishlarni saqlash" : "Reysni yaratish"}
      </button>

      {initialData && (
        <button
          type="button"
          onClick={onCancel}
          className="w-full text-red-500 text-sm hover:underline"
        >
          Tahrirlashni bekor qilish
        </button>
      )}
    </form>
  );
};
