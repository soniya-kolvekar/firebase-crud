"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { checkUserStatus } from "../core/authState";
import { subscribeEvents, deleteEvent, updateEvent } from "../core/eventLogic";

export default function EventsPage() {
  const router = useRouter();

  const [checking, setChecking] = useState(true);
  const [events, setEvents] = useState([]);
  const [popup, setPopup] = useState(null);

  
  useEffect(() => {
    const unsub = checkUserStatus((user) => {
      if (!user) router.replace("/");
      else setChecking(false);
    });
    return () => unsub();
  }, []);

 
  useEffect(() => {
    const unsub = subscribeEvents((data) => setEvents(data));
    return () => unsub();
  }, []);

  if (checking) {
    return (
      <div className="min-h-screen flex justify-center items-center text-white">
        Checking authentication...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-700 via-purple-600 to-pink-500 p-6 text-white">
      <h1 className="text-4xl font-bold text-center mb-6">
        All Events
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((evt) => (
          <div
            key={evt.id}
            className="bg-white/20 backdrop-blur-xl p-4 rounded-xl shadow-lg"
          >
            <img
              src={evt.image}
              className="w-full h-40 rounded-lg object-cover"
            />

            <h2 className="text-xl font-bold mt-3">{evt.name}</h2>
            <p>{evt.place}</p>
            <p className="text-sm opacity-80">{evt.date}</p>

            <div className="flex justify-between mt-4">

              <button
                onClick={() => deleteEvent(evt.id)}
                className="px-5 py-1 bg-white text-indigo-700 rounded-lg"
              >
                Delete
              </button>

              <button
                onClick={() =>
                  updateEvent(evt.id, { name: prompt("New event name:") })
                }
                className="px-5 py-1 bg-white text-indigo-700 rounded-lg"
              >
                Edit
              </button>

              <button
                onClick={() => setPopup(evt)}
                className="px-5 py-1 bg-white text-indigo-700 rounded-lg"
              >
                Info
              </button>
            </div>
          </div>
        ))}
      </div>

     
      {popup && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white text-black rounded-xl p-6 w-96">
            <h2 className="text-xl font-bold">{popup.name}</h2>
            <p className="mt-2">{popup.description}</p>

            <button
              onClick={() => setPopup(null)}
              className="mt-4 w-full bg-red-500 text-white py-2 rounded-lg"
            >
              Close
            </button>
          </div>
        </div>
      )}

      <button
        onClick={() => router.push("/create-events")}
        className="mt-8  w-[500px] bg-white text-indigo-700 py-3 rounded-xl font-bold mx-[500px]"
      >
        ➕ Add Event
      </button>
    </div>
  );
}
