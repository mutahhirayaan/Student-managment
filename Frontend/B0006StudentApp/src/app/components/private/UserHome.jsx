import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function UserHome() {
    const navigate = useNavigate()
    const [data, setData] = useState({
        Mystudents: 0,
        Mybooks: 0,
        myAllotments: 0
    })
    useEffect(() => {
        setData({
            Mystudents: 50,
            Mybooks: 20,
            myAllotments: 5
        })
    }, [])

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-blue-700 p-8 text-white pt-17">
            <div className="mb-10">
                <h1 className="text-3xl font-bold">Welcome, Students</h1>
                <p className="text-blue-200">Your Library Overview</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <GlassCard title=" Student" value={data.Mystudents} />
                <GlassCard title=" Books" value={data.Mybooks} />
                <GlassCard title="Allotments" value={data.myAllotments} />

            </div>
            <div className="mt-12 backdrop-blur-lg bg-white/10 p-6 rounded-2xl border border-white/20 shadow-xl">
                <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
                <div className="flex flex-wrap gap-4">
                    <GlassButton text=" View Students" onClick={() => navigate("/viewstudent")} />
                    <GlassButton text=" View Books" onClick={() => navigate("/viewbook")} />
                    <GlassButton text=" My Allotments" onClick={() => navigate("/viewallotment")} />
                </div>
            </div>
        </div>
    )
}
function GlassCard({ title, value }) {
    return (
        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 shadow-xl hover:scale-105 transition duration-300">
            <h3 className="text-blue-200 text-sm">{title}</h3>
            <p className="text-3xl font-bold mt-2">{value}</p>
        </div>
    )
}
function GlassButton({ text, onClick }) {
    return (
        <button onClick={onClick} className="backdrop-blur-md bg-white/20 border border-white/30 px-5 py-2 rounded-xl shadow-md hover:bg-white/30 hover:scale-105 transition duration-300">
            {text}
        </button>
    )
}