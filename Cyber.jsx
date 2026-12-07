import { useState } from 'react';
import axios from 'axios';

export default function Cyber() {
  const [form, setForm] = useState({ name: '', phone: '', service: '', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post('https://tanmay-backend-p6p5.onrender.com/api/enquiries', {
      ...form,
      type: 'cyber'
    });
    alert('Enquiry भेज दी गई!');
    setForm({ name: '', phone: '', service: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">Cyber Cafe & Jan Seva Kendra</h1>
      
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
        <div>
          <h2 className="text-xl font-semibold mb-3">Services</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>Online Form Filling</li>
            <li>Government Job Applications</li>
            <li>Exam Forms & Admit Cards</li>
            <li>PAN Card Services</li>
            <li>Printing, Scanning & Photocopy</li>
            <li>UCO Bank Customer Service Point</li>
            <li>India Post Payments Bank CSP</li>
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow">
          <h3 className="font-bold mb-4">Enquiry Form</h3>
          <input className="w-full border p-2 mb-3 rounded" placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
          <input className="w-full border p-2 mb-3 rounded" placeholder="Phone" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} required />
          <input className="w-full border p-2 mb-3 rounded" placeholder="Service" value={form.service} onChange={e => setForm({...form, service: e.target.value})} />
          <textarea className="w-full border p-2 mb-3 rounded" placeholder="Message" value={form.message} onChange={e => setForm({...form, message: e.target.value})} />
          <button className="bg-blue-500 text-white px-6 py-2 rounded">Submit</button>
        </form>
      </div>
    </div>
  );
}
