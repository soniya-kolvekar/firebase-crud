"use client";
import { useEffect, useState } from "react";
import { addEvent } from "../core/eventLogic";
import { useRouter } from "next/navigation";
import { checkUserStatus } from "../core/authState";

export default function CreateEventPage() {
  const router = useRouter();

  
  const [checking, setChecking] = useState(true);

  const [event, setEvent] = useState({
    name: "",
    place: "",
    date: "",
    image: "",
    description: "",
  });

  
  useEffect(() => {
    const unsub = checkUserStatus((user) => {
      if (!user) router.replace("/");
      else setChecking(false);
    });

    return () => unsub();
  }, []);

 
  if (checking) {
    return (
      <div className="flex justify-center items-center min-h-screen text-white">
        Checking authentication...
      </div>
    );
  }

  const handleChange = (e) => {
    setEvent({ ...event, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addEvent(event);

    
    setEvent({
      name: "",
      place: "",
      date: "",
      image: "",
      description: "",
    });

    router.push("/Events");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-700 via-purple-600 to-pink-500 p-6">
      <form
        onSubmit={handleSubmit}
        className="bg-white/20 backdrop-blur-xl p-6 rounded-2xl shadow-xl w-full max-w-lg space-y-4 border border-white/30"
      >
        <h2 className="text-3xl font-bold text-center text-white">
          Create Event
        </h2>

        <input
          type="text"
          name="name"
          value={event.name}
          onChange={handleChange}
          placeholder="Event Name"
          className="w-full bg-white/70 border rounded-lg px-3 py-2"
        />

        <input
          type="text"
          name="place"
          value={event.place}
          onChange={handleChange}
          placeholder="Event Place"
          className="w-full bg-white/70 border rounded-lg px-3 py-2"
        />

        <input
          type="date"
          name="date"
          value={event.date}
          onChange={handleChange}
          className="w-full bg-white/70 border rounded-lg px-3 py-2"
        />

        <input
          type="text"
          name="image"
          value={event.image}
          onChange={handleChange}
          placeholder="Image URL"
          className="w-full bg-white/70 border rounded-lg px-3 py-2"
        />

        <textarea
          name="description"
          value={event.description}
          onChange={handleChange}
          placeholder="Event Description"
          className="w-full bg-white/70 border rounded-lg px-3 py-2"
        ></textarea>

        <button className="w-full bg-indigo-600 text-white py-2 rounded-lg">
          Submit
        </button>
      </form>
    </div>
  );
}
