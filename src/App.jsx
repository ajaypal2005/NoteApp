import { useState, useEffect } from "react";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api/notes";

const App = () => {
  const [title,   setTitle]   = useState("");
  const [details, setDetails] = useState("");
  const [notes,   setNotes]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [adding,  setAdding]  = useState(false);
  const [error,   setError]   = useState("");

  // ── Fetch all notes on mount ─────────────────────────────────────────────
  useEffect(() => {
    fetch(API)
      .then((r) => r.json())
      .then((data) => {
        setNotes(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Could not load notes. Is the server running?");
        setLoading(false);
      });
  }, []);

  // ── Add a note ───────────────────────────────────────────────────────────
  const submitHandler = async (e) => {
    e.preventDefault();
    if (!title.trim() || !details.trim()) return;

    setAdding(true);
    setError("");

    try {
      const res  = await fetch(API, {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ title, details }),
      });
      const note = await res.json();

      if (!res.ok) throw new Error(note.error || "Failed to add note.");

      setNotes([note, ...notes]);   // prepend so newest is first
      setTitle("");
      setDetails("");
    } catch (err) {
      setError(err.message);
    } finally {
      setAdding(false);
    }
  };

  // ── Delete a note ────────────────────────────────────────────────────────
  const deleteNote = async (id) => {
    try {
      const res = await fetch(`${API}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete note.");
      setNotes(notes.filter((n) => n._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="h-screen lg:flex bg-black text-white">

      {/* ── LEFT: Add Note Form ─────────────────────────────────────────── */}
      <form
        onSubmit={submitHandler}
        className="flex gap-4 lg:w-1/2 p-10 flex-col items-start"
      >
        <h1 className="text-4xl mb-2 font-bold">Add Notes</h1>

        {error && (
          <p className="w-full text-sm text-red-400 bg-red-950 border border-red-700 rounded px-4 py-2">
            {error}
          </p>
        )}

        <input
          type="text"
          placeholder="Enter Notes Heading"
          className="px-5 w-full font-medium py-2 border-2 outline-none rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          className="px-5 w-full font-medium h-32 py-2 flex items-start flex-row border-2 outline-none rounded"
          placeholder="Write Details here"
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          required
        />

        <button
          disabled={adding}
          className="bg-white active:scale-95 font-medium w-full outline-none text-black px-5 py-2 rounded disabled:opacity-50"
        >
          {adding ? "Saving…" : "Add Note"}
        </button>
      </form>

      {/* ── RIGHT: Recent Notes ─────────────────────────────────────────── */}
      <div className="lg:w-1/2 lg:border-l-2 p-10">
        <h1 className="text-4xl font-bold">Recent Notes</h1>

        {loading ? (
          <p className="mt-6 text-gray-400">Loading notes…</p>
        ) : (
          <div className="flex flex-wrap items-start justify-start gap-5 mt-6 h-[90%] overflow-auto">
            {notes.length === 0 && (
              <p className="text-gray-500 text-sm">No notes yet. Add one!</p>
            )}

            {notes.map((note) => (
              <div
                key={note._id}
                className="flex justify-between flex-col items-start relative h-52 w-40 bg-cover rounded-xl text-black pt-9 pb-4 px-4 bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]"
              >
                <div>
                  <h3 className="leading-tight text-lg font-bold">
                    {note.title}
                  </h3>
                  <p className="mt-2 leading-tight text-xs font-semibold text-gray-600">
                    {note.details}
                  </p>
                </div>
                <button
                  onClick={() => deleteNote(note._id)}
                  className="w-full cursor-pointer active:scale-95 bg-red-500 py-1 text-xs rounded font-bold text-white"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
