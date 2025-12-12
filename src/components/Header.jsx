
function Header() {
  return (
    <header className="bg-sky-500 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <a href="/" className="text-2xl font-semibold">Employee</a>
          </div>

          <nav className="flex items-center space-x-3">
            <a
              href="/login"
              className="px-3 py-1 rounded hover:bg-sky-600/80 transition"
            >
              Login
            </a>

            <a
              href="/register"
              className="px-3 py-1 rounded bg-white text-sky-600 font-medium hover:opacity-95 transition"
            >
              Register
            </a>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header
