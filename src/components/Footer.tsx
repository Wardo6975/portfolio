
export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-8">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <p className="flex items-center justify-center space-x-2">
          <span>Made by Eduardo Ibarra</span>
        </p>
        <p className="mt-2 text-gray-400 text-sm">
          © {new Date().getFullYear()} All rights reserved.
        </p>
      </div>
    </footer>
  );
}
