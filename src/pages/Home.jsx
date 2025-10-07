import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Select from 'react-select';
import { BsStars } from 'react-icons/bs';
import { HiOutlineCode } from 'react-icons/hi';
import Editor from '@monaco-editor/react';
import { IoCloseSharp, IoCopy } from 'react-icons/io5';
import { PiExportBold } from 'react-icons/pi';
import { ImNewTab } from 'react-icons/im';
import { FiRefreshCcw } from 'react-icons/fi';
import { GoogleGenAI } from "@google/genai";
import { HashLoader } from 'react-spinners';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';

const Home = () => {
  const options = [
    { value: 'html-css', label: 'HTML + CSS' },
    { value: 'html-tailwind', label: 'HTML + Tailwind CSS' },
    { value: 'html-bootstrap', label: 'HTML + Bootstrap' },
    { value: 'html-css-js', label: 'HTML + CSS + JS' },
    { value: 'html-tailwind-bootstrap', label: 'HTML + Tailwind + Bootstrap' },
  ];

  const [darkMode, setDarkMode] = useState(true);
  const [outputScreen, setOutputScreen] = useState(false);
  const [tab, setTab] = useState(1);
  const [prompt, setPrompt] = useState("");
  const [frameWork, setFrameWork] = useState(options[0]);
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [isNewTabOpen, setIsNewTabOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [loaderTextIndex, setLoaderTextIndex] = useState(0);

  const loaderTexts = [
    "Initializing AI Core...",
    "Analyzing Components...",
    "Generating UI Layout...",
    "Finalizing Design..."
  ];

  const ai = new GoogleGenAI({
    apiKey: import.meta.env.VITE_GEMINI_API_KEY
  });

  // Update dark/light mode variables
  useEffect(() => {
    if (darkMode) {
      document.documentElement.style.setProperty('--primary-bg', '#09090B');
      document.documentElement.style.setProperty('--secondary-bg', '#141319');
      document.documentElement.style.setProperty('--tertiary-bg', '#17171C');
      document.body.style.color = '#fff';
    } else {
      document.documentElement.style.setProperty('--primary-bg', '#f5f5f5');
      document.documentElement.style.setProperty('--secondary-bg', '#e0e0e0');
      document.documentElement.style.setProperty('--tertiary-bg', '#cfcfcf');
      document.body.style.color = '#000';
    }
  }, [darkMode]);

  // Loader animation
  useEffect(() => {
    let interval;
    if (loading) {
      interval = setInterval(() => {
        setLoaderTextIndex(prev => (prev + 1) % loaderTexts.length);
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const extractCode = (response) => {
    const match = response.match(/```(?:\w+)?\n?([\s\S]*?)```/);
    return match ? match[1].trim() : response.trim();
  }

  const getResponse = async () => {
    if (!prompt.trim()) return toast.error("Please describe your component first");

    try {
      setLoading(true);
      setOutputScreen(false);

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `
        You are an expert UI developer. Generate a modern, responsive, animated UI component for: ${prompt}
        Framework: ${frameWork.label}.
        Requirements:
        - Clean, readable code.
        - Fully responsive.
        - Include animations and hover effects.
        - Return ONLY code inside markdown code block.
        - Use a single HTML file.
        `
      });

      setCode(extractCode(response.text));
      setOutputScreen(true);

    } catch (err) {
      console.error(err);
      toast.error("Error generating code");
    } finally {
      setLoading(false);
    }
  }

  const copyCode = async () => {
    if (!code.trim()) return toast.error("No code to copy");
    try {
      await navigator.clipboard.writeText(code);
      toast.success("Copied to clipboard");
    } catch {
      toast.error("Failed to copy");
    }
  };

  const downloadFile = () => {
    if (!code.trim()) return toast.error("No code to download");
    const blob = new Blob([code], { type: 'text/html' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = "GenCom-Component.html";
    link.click();
    URL.revokeObjectURL(link.href);
    toast.success("File downloaded");
  };

  const AILoader = () => (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-gray-950 via-gray-900 to-black z-50">
      <div className="absolute w-[400px] h-[400px] bg-cyan-500/20 blur-3xl rounded-full animate-pulse" />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="p-10 rounded-2xl border border-cyan-400/30 backdrop-blur-sm shadow-[0_0_30px_rgba(56,189,248,0.2)]"
      >
        <HashLoader color="#22d3ee" size={80} />
        <motion.p
          key={loaderTextIndex}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mt-8 text-xl font-medium text-cyan-300 tracking-wide text-center"
        >
          {loaderTexts[loaderTextIndex]}
        </motion.p>
        <motion.p
          className="mt-4 text-sm text-gray-400 tracking-wider"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          powered by <span className="text-cyan-400 font-semibold">GenCom AI</span>
        </motion.p>
      </motion.div>
    </div>
  );

  return (
    <>
      {loading && <AILoader />}
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      <div className="min-h-screen px-6 py-8 lg:px-16 transition-all duration-300" style={{ backgroundColor: 'var(--primary-bg)', color: darkMode ? '#fff' : '#000' }}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* LEFT: Prompt */}
          <div className="rounded-2xl p-6 shadow-xl border" style={{ backgroundColor: 'var(--secondary-bg)', borderColor: 'var(--tertiary-bg)' }}>
            <h3 className="text-2xl font-bold mb-2">AI Component Generator</h3>
            <p className={`text-sm mb-5 ${darkMode ? 'text-gray-400' : 'text-gray-800'}`}>
              Describe your component and let AI build it for you ✨
            </p>

            <label className="font-semibold" style={{ color: darkMode ? '#ddd' : '#333' }}>Framework</label>
            <Select
              className="mt-2 mb-4"
              options={options}
              value={frameWork}
              onChange={(selected) => setFrameWork(selected)}
              styles={{
                control: (base) => ({ ...base, backgroundColor: darkMode ? "#111" : "#eee", borderColor: darkMode ? "#333" : "#ccc", color: darkMode ? "#fff" : "#000" }),
                menu: (base) => ({ ...base, backgroundColor: darkMode ? "#111" : "#fff", color: darkMode ? "#fff" : "#000" }),
                option: (base, state) => ({
                  ...base,
                  backgroundColor: state.isSelected ? (darkMode ? "#333" : "#ddd") : state.isFocused ? (darkMode ? "#222" : "#eee") : darkMode ? "#111" : "#fff",
                  color: darkMode ? "#fff" : "#000",
                  "&:active": { backgroundColor: darkMode ? "#444" : "#ccc" }
                }),
                singleValue: (base) => ({ ...base, color: darkMode ? "#fff" : "#000" }),
                placeholder: (base) => ({ ...base, color: darkMode ? "#aaa" : "#666" }),
              }}
            />

            <label className="font-semibold" style={{ color: darkMode ? '#ddd' : '#333' }}>Describe your component</label>
            <textarea
              onChange={(e) => setPrompt(e.target.value)}
              value={prompt}
              className="w-full min-h-[200px] mt-3 p-4 rounded-xl border focus:ring-2 outline-none resize-none"
              style={{
                backgroundColor: darkMode ? '#0B0B0E' : '#fff',
                borderColor: darkMode ? '#2A2A30' : '#ccc',
                color: darkMode ? '#fff' : '#000'
              }}
              placeholder="Describe your component in detail..."
            />

            <div className="mt-5 flex justify-end">
              <button
                onClick={getResponse}
                disabled={loading}
                className="flex items-center gap-2 px-6 py-3 rounded-lg font-semibold bg-gradient-to-r from-purple-500 to-indigo-600 transition-all hover:scale-105 disabled:opacity-50"
              >
                {loading ? <HashLoader color="white" size={20} /> : <BsStars />}
                {loading ? "Generating..." : "Generate"}
              </button>
            </div>
          </div>

          {/* RIGHT: Output */}
          <div className="rounded-2xl shadow-xl border overflow-hidden relative" style={{ backgroundColor: 'var(--secondary-bg)', borderColor: 'var(--tertiary-bg)' }}>
            {!outputScreen ? (
              <div className="flex flex-col items-center justify-center h-full text-gray-400">
                <div className="p-5 w-[80px] h-[80px] flex items-center justify-center text-3xl rounded-full bg-gradient-to-r from-purple-500 to-indigo-600 mb-3">
                  <HiOutlineCode />
                </div>
                <p>Generated code will appear here</p>
              </div>
            ) : (
              <>
                <div className="flex">
                  <button onClick={() => setTab(1)} className={`flex-1 py-3 font-semibold ${tab === 1 ? "bg-purple-600" : "bg-[#1E1E24]"}`}>Code</button>
                  <button onClick={() => setTab(2)} className={`flex-1 py-3 font-semibold ${tab === 2 ? "bg-purple-600" : "bg-[#1E1E24]"}`}>Preview</button>
                </div>

                <div className="sticky top-0 z-10 flex justify-between items-center px-4 py-2 border-b" style={{ backgroundColor: 'var(--tertiary-bg)', borderColor: 'var(--primary-bg)' }}>
                  <p className="font-semibold" style={{ color: darkMode ? '#ddd' : '#333' }}>Editor</p>
                  <div className="flex gap-2">
                    {tab === 1 ? (
                      <>
                        <button onClick={copyCode} className="p-2 rounded-lg hover:bg-gray-500/20"><IoCopy /></button>
                        <button onClick={downloadFile} className="p-2 rounded-lg hover:bg-gray-500/20"><PiExportBold /></button>
                      </>
                    ) : (
                      <>
                        <button onClick={() => setIsNewTabOpen(true)} className="p-2 rounded-lg hover:bg-gray-500/20"><ImNewTab /></button>
                        <button onClick={() => setRefreshKey(prev => prev + 1)} className="p-2 rounded-lg hover:bg-gray-500/20"><FiRefreshCcw /></button>
                      </>
                    )}
                  </div>
                </div>

                <div className="h-[70vh]">
                  {tab === 1 ? (
                    <Editor value={code} height="100%" theme={darkMode ? "vs-dark" : "light"} language="html" />
                  ) : (
                    <iframe key={refreshKey} srcDoc={code} className="w-full h-full" style={{ backgroundColor: darkMode ? '#fff' : '#f5f5f5' }} />
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Fullscreen Preview */}
      {isNewTabOpen && (
        <div className="fixed inset-0 z-50 flex flex-col" style={{ backgroundColor: darkMode ? '#141319' : '#fff' }}>
          <div className="flex justify-between items-center px-5 py-3 border-b" style={{ borderColor: darkMode ? '#333' : '#ccc', backgroundColor: darkMode ? '#1B1B21' : '#eee' }}>
            <h3 style={{ color: darkMode ? '#ddd' : '#333' }} className="font-bold">Preview</h3>
            <button onClick={() => setIsNewTabOpen(false)} className="p-2 rounded-lg border hover:bg-gray-200">
              <IoCloseSharp style={{ color: darkMode ? '#fff' : '#000' }} />
            </button>
          </div>
          <iframe srcDoc={code} className="w-full h-full"></iframe>
        </div>
      )}
    </>
  );
};

export default Home;
