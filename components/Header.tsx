import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-blue-600 hover:text-blue-700">
          TempConvert
        </Link>
        <nav className="flex items-center gap-6">
          <Link href="/" className="text-gray-600 hover:text-gray-900 text-sm font-medium">
            Home
          </Link>
          <Link href="/tools" className="text-gray-600 hover:text-gray-900 text-sm font-medium">
            All Tools
          </Link>
        </nav>
      </div>
    </header>
  )
}