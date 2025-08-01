import Link from 'next/link'
import React from 'react'

const Header = () => {
  return (
    <header className="w-full py-3 bg-white dark:bg-gray-900 shadow-sm">
  <nav className="flex items-center justify-center gap-6">
    <Link
      href="/create"
      className="text-gray-800 dark:text-gray-100 text-sm font-medium relative after:block after:h-0.5 after:bg-blue-500 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-left transition-colors duration-200"
    >
      Create New Quiz
    </Link>
    <Link
      href="/"
      className="text-gray-800 dark:text-gray-100 text-sm font-medium relative after:block after:h-0.5 after:bg-blue-500 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-left transition-colors duration-200"
    >
      My Quizzes
    </Link>
  </nav>
</header>
  )
}

export default Header