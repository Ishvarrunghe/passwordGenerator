import { useCallback, useEffect, useState, useRef } from "react";
import "./App.css";

function App() {
  const [length, setLength] = useState(12);
  const [numberAllowed, setNumberAllowed] = useState(true);
  const [charAllowed, setCharAllowed] = useState(true);
  const [password, setPassword] = useState("");

  const passwordRef = useRef(null);

  // 🔐 Password Generator
  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numberAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*-_+=[]{}~`";

    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * str.length);
      pass += str[randomIndex];
    }

    setPassword(pass);
  }, [length, numberAllowed, charAllowed]);

  // 📋 Copy Password
  const copyPasswordToClipboard = () => {
    passwordRef.current.select();
    navigator.clipboard.writeText(password);
  };

  // ⚡ Auto generate when settings change
  useEffect(() => {
    passwordGenerator();
  }, [length, numberAllowed, charAllowed, passwordGenerator]);

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-900">

      {/* Main Card */}
      <div className="w-[90%] max-w-2xl bg-gray-800 text-orange-400 rounded-3xl shadow-2xl p-10">

        {/* Heading */}
        <h1 className="text-4xl font-bold text-center text-white mb-8">
          🔐 Password Generator
        </h1>

        {/* Password Field */}
        <div className="flex mb-8 rounded-xl overflow-hidden shadow-md">
          <input
            type="text"
            value={password}
            onChange={(e) => setPassword(e.target.value)} // ✅ manual typing allowed
            ref={passwordRef}
            className="w-full px-5 py-3 text-xl outline-none bg-amber-50 text-gray-900"
            placeholder="Your secure password"
          />
          <button
            onClick={copyPasswordToClipboard}
            className="bg-blue-700 px-6 text-white text-lg font-semibold hover:bg-blue-800 transition"
          >
            Copy
          </button>
        </div>

        {/* Controls */}
        <div className="space-y-6 text-lg">

          {/* Length */}
          <div className="flex items-center gap-4">
            <label className="text-white font-medium w-28">
              Length: {length}
            </label>
            <input
              type="range"
              min={7}
              max={50}
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
              className="w-full cursor-pointer"
            />
          </div>

          {/* Options */}
          <div className="flex gap-10">

            <label className="flex items-center gap-3 text-white cursor-pointer">
              <input
                type="checkbox"
                checked={numberAllowed}
                onChange={() => setNumberAllowed((prev) => !prev)}
                className="w-5 h-5"
              />
              Numbers
            </label>

            <label className="flex items-center gap-3 text-white cursor-pointer">
              <input
                type="checkbox"
                checked={charAllowed}
                onChange={() => setCharAllowed((prev) => !prev)}
                className="w-5 h-5"
              />
              Special Characters
            </label>

          </div>

          {/* Generate Button */}
          <button
            onClick={passwordGenerator}
            className="w-full mt-6 py-3 bg-green-600 text-white text-xl font-bold rounded-xl hover:bg-green-700 transition"
          >
            Generate New Password
          </button>

        </div>
      </div>
    </div>
  );
}

export default App;
