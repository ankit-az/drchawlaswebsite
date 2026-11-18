import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Header bar: background color, flex, padding */}
      <header className="flex items-center justify-between bg-teal-700 px-6 py-4 text-white">
        <span className="text-xl font-bold">Dr. Chawla's Healthcare</span>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-12">
        {/* Typography: size, weight, color */}
        <h1 className="text-6xl font-extrabold tracking-tight text-teal-800">
          welcome to the hello.ui
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-600">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
          incididunt ut labore et dolore magna aliqua. If this paragraph is grey, sits under
          the heading with a gap, and wraps at a comfortable width, Tailwind is working.
        </p>

        {/* Buttons: hover states and transitions */}
        <div className="mt-8 flex flex-wrap gap-4">
          <button className="rounded-lg bg-teal-600 px-5 py-2.5 font-semibold text-white shadow transition hover:bg-teal-700">
            Book consultation
          </button>
          <button className="rounded-lg border-2 border-teal-600 px-5 py-2.5 font-semibold text-teal-700 transition hover:bg-teal-50">
            View medicines
          </button>
        </div>

        {/* Grid: 1 column on mobile, 3 on desktop */}
        <section className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-xl bg-white p-6 shadow-md">
            <h2 className="text-lg font-semibold text-teal-700">General checkup</h2>
            <p className="mt-2 text-sm text-slate-500">
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
            </p>
          </div>
          <div className="rounded-xl bg-white p-6 shadow-md">
            <h2 className="text-lg font-semibold text-teal-700">Online consultation</h2>
            <p className="mt-2 text-sm text-slate-500">
              Duis aute irure dolor in reprehenderit in voluptate velit esse.
            </p>
          </div>
          <div className="rounded-xl bg-white p-6 shadow-md">
            <h2 className="text-lg font-semibold text-teal-700">Pharmacy</h2>
            <p className="mt-2 text-sm text-slate-500">
              Excepteur sint occaecat cupidatat non proident, sunt in culpa.
            </p>
          </div>
        </section>

       
      </main>
    </div>
  )
}

export default App
