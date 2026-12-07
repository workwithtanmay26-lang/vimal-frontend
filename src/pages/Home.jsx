import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-yellow-500 text-white py-6 text-center">
        <h1 className="text-4xl font-bold">Vimal Digital Studio & Jan Seva Kendra</h1>
        <p className="mt-2 text-lg">Owner: Vikas Verma (Vimal)</p>
      </header>

      <div className="max-w-6xl mx-auto p-6 grid md:grid-cols-3 gap-6">
        <Link to="/studio" className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition text-center">
          <h2 className="text-2xl font-bold text-yellow-600">Vimal Digital Studio</h2>
          <p className="mt-2">Passport Photo, Wedding Photography, Printing, Editing, Lamination</p>
        </Link>

        <Link to="/cyber" className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition text-center">
          <h2 className="text-2xl font-bold text-blue-600">Cyber Cafe & Jan Seva</h2>
          <p className="mt-2">Forms, PAN Card, UCO Bank CSP, India Post, Printing & Scanning</p>
        </Link>

        <Link to="/insurance" className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition text-center">
          <h2 className="text-2xl font-bold text-green-600">Vehicle Insurance</h2>
          <p className="mt-2">Two/Four Wheeler, Renewal, Comprehensive, Third Party</p>
        </Link>
      </div>

      <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow mt-6">
        <h3 className="text-2xl font-bold mb-4">Contact & Location</h3>
        <p><strong>Address:</strong> LIG-4, Jarauli Phase 2, Kanpur Nagar, Opposite Sardar Patel Inter College, Near Water Tank</p>
        <p><strong>Phone:</strong> 8081430440 / 9450568902</p>
        <p><strong>Email:</strong> vimaljansevakendra@gmail.com</p>
        <p><strong>Timing:</strong> 8:00 AM – 11:00 PM (Daily)</p>

        <a 
          href="https://wa.me/918081430440" 
          target="_blank" 
          rel="noreferrer"
          className="inline-block mt-4 bg-green-500 text-white px-6 py-3 rounded-lg font-semibold"
        >
          WhatsApp पर Enquiry करें
        </a>

        <div className="mt-6">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558.5!2d80.35!3d26.45!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDI3JzAwLjAiTiA4MMKwMjEnMDAuMCJF!5e0!3m2!1sen!2sin!4v1700000000000"
            className="w-full h-64 rounded-lg"
            allowFullScreen 
            loading="lazy"
            title="Location Map"
          ></iframe>
        </div>

        <div className="mt-6 text-center">
          <h4 className="text-xl font-bold">Payment QR</h4>
          <p className="text-sm text-gray-600 mb-2">PhonePe / UPI (State Bank ... - 3853)</p>
          <div className="bg-gray-200 border-2 border-dashed rounded-xl w-48 h-48 mx-auto flex items-center justify-center">
            QR Code यहाँ डालें
          </div>
        </div>
      </div>
    </div>
  );
}
