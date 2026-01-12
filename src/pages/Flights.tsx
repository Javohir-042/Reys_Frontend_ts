import React, { useEffect, useState } from "react";
import { FlightService } from "../Services/api.service";
import type { IFlight, FlightDto } from "../types/api";
import { FlightForm } from "../components/FlightForm";

function Flights() {
  const [flights, setFlights] = useState<IFlight[]>([]);
  const [editingFlight, setEditingFlight] = useState<IFlight | null>(null);

  // Ma'lumotlarni yuklash funksiyasi
  const loadFlights = async () => {
    try {
      const data = await FlightService.getAll();
      setFlights(data);
    } catch (err) {
      console.error("Ma'lumot yuklashda xato:", err);
    }
  };

  useEffect(() => {
    loadFlights();
  }, []);

  // Vaqtni siz xohlagandek "2026-01-10 18:05" formatida ko'rsatish
  const displayTime = (dateString: string) => {
    if (!dateString) return "Noma'lum";
    // T harfini bo'shliq bilan almashtiradi va soniyalarni olib tashlaydi
    return dateString.replace("T", " ").slice(0, 16);
  };

  // Forma yuborilganda ishlaydigan mantiq
  const handleFlightSubmit = async (data: FlightDto) => {
    try {
      const payload = {
        ...data,
        // Inputdan kelgan vaqtni backend uchun ISO formatiga o'tkazish
        departureTime: new Date(data.departureTime).toISOString(),
        arrivalTime: new Date(data.arrivalTime).toISOString(),
      };

      if (editingFlight) {
        await FlightService.update(editingFlight.id, payload);
      } else {
        await FlightService.create(payload);
      }

      setEditingFlight(null); // Formani tozalash uchun tahrirlashni yopish
      loadFlights(); // Ro'yxatni yangilash
      alert("Muvaffaqiyatli saqlandi!");
    } catch (err: any) {
      alert("Xatolik yuz berdi: " + (err.response?.data?.message || "Xatolik"));
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-center text-blue-600 italic uppercase tracking-widest">
        Airport Management
      </h2>

      {/* Reys yaratish va tahrirlash formasi */}
      <div className="max-w-4xl mx-auto">
        <FlightForm
          onSubmit={handleFlightSubmit}
          initialData={editingFlight}
          onCancel={() => setEditingFlight(null)}
          key={editingFlight?.id || "new-flight"}
        />
      </div>

      {/* Reyslar ro'yxati (2 tadan joylashadi) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {flights.map((f) => (
          <div
            key={f.id}
            className="p-4 border rounded-xl bg-white shadow-sm border-l-[6px] border-l-blue-500 flex justify-between items-center"
          >
            <div className="space-y-1">
              <h3 className="font-bold text-xl text-gray-800">{f.flightNum}</h3>
              <p className="text-sm text-blue-500 font-semibold">
                {f.flightCompany}
              </p>

              <div className="pt-2 space-y-1 text-[11px] text-gray-500 font-medium italic">
                <div className="flex items-center gap-1">
                  <span>🛫 Uchish:</span>
                  <span>{displayTime(f.departureTime)}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span>🛬 Qo'nish:</span>
                  <span>{displayTime(f.arrivalTime)}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setEditingFlight(f)}
                className="w-10 h-10 flex items-center justify-center bg-yellow-400 text-white rounded-lg shadow hover:bg-yellow-500 transition-colors"
                title="Tahrirlash"
              >
                ✏️
              </button>
              <button
                onClick={() => {
                  if (confirm("Ushbu reys o'chirilsinmi?"))
                    FlightService.delete(f.id).then(loadFlights);
                }}
                className="w-10 h-10 flex items-center justify-center bg-red-500 text-white rounded-lg shadow hover:bg-red-600 transition-colors"
                title="O'chirish"
              >
                🗑️
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Flights;
