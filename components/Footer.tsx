export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-gray-400 text-sm">
          © {new Date().getFullYear()} Afriasyah Septyarno. All rights reserved.
        </p>
        <div className="flex justify-center space-x-4 mt-3">
          <a href="mailto:afriansyah1109@gmail.com" className="text-gray-400 hover:text-white text-sm transition-colors">
            Email
          </a>
          <span className="text-gray-600">·</span>
          <a href="https://github.com/" target="_blank" className="text-gray-400 hover:text-white text-sm transition-colors">
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
