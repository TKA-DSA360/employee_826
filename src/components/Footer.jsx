
function Footer() {
  return (
    <div>
    <footer className="bg-gray-200 h-24 p-6 flex items-center justify-center">
      <p className="text-sm text-gray-600">
        &copy; {new Date().getFullYear()} Employee Management System. All rights reserved.
      </p>
    </footer>
    </div>
  );
}

export default Footer
