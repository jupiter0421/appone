import React, { useState } from "react";

const AIDemo = () => {
    const [input, setInput] = useState("")
    const [reply, setReply] = useState("")

    const handleAsk = () => {
        setReply("This is a sample AI response demonstrating UI behavior.")
    }

    return (
        <section id="ai-demo" className="py-20 bg-white">
            <h2 className="text-3xl font-bold text-center mb-8">AI Demo Widget</h2>

            <div className="max-w-xl mx-auto bg-gray-100 p-6 rounded-xl shadow space-y-4">
                <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className="w-full p-3 border rounded"
                    placeholder="Type something…"
                />

                <button
                    onClick={handleAsk}
                    className="w-full p-3 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                >
                    Ask AI
                </button>

                {reply && <p className="p-3 bg-white rounded shadow">{reply}</p>}
            </div>
        </section>
    )

}

export default AIDemo;
