import { useState, useEffect } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

export default function App() {
  const [username, setUsername] = useState("");
  const [isJoined, setIsJoined] = useState(false);
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  useEffect(() => {
    socket.on("receiveMessage", (data) => {
      setChat((prev) => [...prev, data]);
    });

    return () => {
      socket.off("receiveMessage");
    };
  }, []);

  const joinChat = () => {
    if (username.trim() !== "") {
      setIsJoined(true);
    }
  };

  const sendMessage = (e) => {
    e.preventDefault();
    if (message.trim() === "") return;

    socket.emit("sendMessage", { username, message });
    setMessage("");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
      {!isJoined ? (
        <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
          <h1 className="text-2xl font-bold mb-4">Enter your name</h1>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Your name"
            className="p-2 rounded-lg border border-gray-600 bg-gray-700 mb-3 w-full"
          />
          <button
            onClick={joinChat}
            className="bg-blue-500 px-4 py-2 rounded-lg w-full hover:bg-blue-600"
          >
            Join Chat
          </button>
        </div>
      ) : (
        <div className="w-full max-w-md bg-gray-800 rounded-2xl p-4 shadow-lg">
          <h1 className="text-3xl font-bold mb-4">💬 Chat Room</h1>

          {/* Messages */}
          <div className="h-64 overflow-y-auto mb-3 border border-gray-700 rounded-lg p-2 bg-gray-700">
            {chat.map((msg, index) => (
              <p key={index} className="bg-gray-600 p-2 rounded-lg my-1">
                <strong>{msg.username}: </strong>{msg.message}
              </p>
            ))}
          </div>

          {/* Input */}
          <form onSubmit={sendMessage} className="flex gap-2">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 p-2 rounded-lg border border-gray-600 bg-gray-700 focus:outline-none"
            />
            <button type="submit" className="bg-blue-500 px-4 py-2 rounded-lg hover:bg-blue-600">
              Send
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
