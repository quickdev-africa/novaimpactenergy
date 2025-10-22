import Link from 'next/link';

export default function SimpleNavigation() {
  return (
    <header className="fixed top-0 left-0 w-full bg-white border-b border-gray-200 z-50">
      <nav className="flex items-center justify-center h-11 px-6">
        <span className="text-sm font-normal text-gray-900">Nova</span>
      </nav>
    </header>
  );
}