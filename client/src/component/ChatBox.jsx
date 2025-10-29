import React, { useState, useEffect, useRef } from "react";

const ChatBox = () => {
  const [messages, setMessages] = useState([]); // stores chat messages
  const [input, setInput] = useState(""); // user input
  const [loading, setLoading] = useState(false); // loading indicator
  const messagesEndRef = useRef(null);

  const token = localStorage.getItem("token");

  // Scroll to bottom whenever messages change
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  useEffect(scrollToBottom, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || !token) return; // don't send empty message or missing token

    const userMessage = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ message: input }),
      });

      if (!res.ok) throw new Error("Failed to fetch AI response");

      const data = await res.json();
      const botMessage = { role: "bot", content: data.reply || "Sorry, no response." };
      setMessages((prev) => [...prev, botMessage]);
    } catch (err) {
      console.error("ChatBox error:", err);
      const errorMessage = { role: "bot", content: "Error fetching response. Try again later." };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <div className="flex flex-col h-[400px] border rounded-lg overflow-hidden">
      {/* Messages */}
      <div className="flex-1 p-4 overflow-y-auto bg-gray-50">
        {messages.length === 0 && <p className="text-gray-400 text-center">Start chatting...</p>}
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`my-1 p-2 rounded ${
              msg.role === "user" ? "bg-blue-200 text-right ml-auto" : "bg-gray-200 text-left mr-auto"
            }`}
          >
            {msg.content}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-2 bg-white flex gap-2 border-t">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={loading ? "Waiting for response..." : "Type a message..."}
          className="flex-1 border rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-300"
          disabled={loading}
        />
        <button
          onClick={sendMessage}
          disabled={loading || !input.trim()}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:opacity-50"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatBox;
