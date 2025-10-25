import { Globe } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
          <Globe className="w-7 h-7 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-blue-900">Asia Risk Platform</h1>
          <p className="text-xs text-gray-600">Revolutionizing Risk Management for a Safer Asia</p>
        </div>
      </div>

      <nav className="flex items-center gap-6">
        <a href="#" className="text-blue-600 font-semibold border-b-2 border-blue-600 pb-1">Risk Database</a>
        <a href="#" className="text-blue-500 hover:text-blue-700">Risk Assessment Tool</a>
        <a href="#" className="text-blue-500 hover:text-blue-700">Knowledge Repository</a>
      </nav>

      <div className="flex items-center gap-3">
        {/* <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
          C
        </div> */}
        {/* <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-pink-600 rounded-full flex items-center justify-center text-white font-bold">
          A
        </div> */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white">
            👤
          </div>
          <span className="text-sm font-semibold text-gray-700">Ida Farida ▼</span>
        </div>
      </div>
    </header>
  );
}
