"use client";
import { useState } from "react";
import { db } from "@/lib/firebase";
import { collection, addDoc } from "firebase/firestore";

export default function BookingForm({ dict }: { dict: any }) {
    const [formData, setFormData] = useState({ name: "", email: "", date: "" });
    const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("loading");
        try {
            await addDoc(collection(db, "appointments"), {
                ...formData,
                createdAt: new Date()
            });
            setStatus("success");
            alert(dict.booking.successMessage || "Success!");
        } catch (err) {
            console.error("Error: ", err);
            setStatus("idle");
        }
    };

    return (
        <form onSubmit={handleSubmit} className="p-6 max-w-md mx-auto space-y-4 shadow-lg rounded-xl bg-white">
            <input
                type="text"
                required
                placeholder={dict.booking.nameLabel}
                className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
                onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
            <input
                type="email"
                required
                placeholder="Email"
                className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
                onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
            <input
                type="date"
                required
                className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
                onChange={(e) => setFormData({...formData, date: e.target.value})}
            />
            <button
                type="submit"
                disabled={status === "loading"}
                className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition disabled:bg-slate-400"
            >
                {status === "loading" ? "..." : dict.booking.submitBtn}
            </button>
        </form>
    );
}