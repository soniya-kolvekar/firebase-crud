import { database } from "./firebaseApp";
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot
} from "firebase/firestore";

const eventCollection = collection(database, "Events");


export async function addEvent(event) {
  try {
    await addDoc(eventCollection, event);
  } catch (error) {
    console.log("Add Event Error:", error);
  }
}


export function subscribeEvents(callback) {
  return onSnapshot(eventCollection, (snapshot) => {
    const events = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    callback(events);
  });
}


export async function updateEvent(id, newData) {
  try {
    await updateDoc(doc(database, "Events", id), newData);
  } catch (error) {
    console.log("Update Error:", error);
  }
}


export async function deleteEvent(id) {
  try {
    await deleteDoc(doc(database, "Events", id));
  } catch (error) {
    console.log("Delete Error:", error);
  }
}
