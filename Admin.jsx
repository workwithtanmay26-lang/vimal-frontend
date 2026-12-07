import { useState } from 'react';
import axios from 'axios';

export default function Admin() {
  const [login, setLogin] = useState({ username: '', password: '' });
  const [token, setToken] = useState('');
  const [enquiries, setEnquiries] = useState([]);

  const handleLogin = async (e) => {
    e.preventDefault();
    const res = await axios.post('https://tanmay-backend-p6p5.onrender.com/api/admin/login', login);
    if (res.data.success) {
      setToken(res.data.token);
      const data = await axios.get('https://tanmay-backend-p6p5.onrender.com/api/enquiries');
      setEnquiries(data.data);
    }
  };

  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <form onSubmit={handleLogin} className="bg-white p-8 rounded-xl shadow w-96">
          <h2 className="text-2xl font-bold mb-4 text-center">Admin Login</h2>
          <input className="w-full border p-2 mb-3 rounded" placeholder="Username" onChange={e => setLogin({...login, username: e.target.value})} />
          <input type="password" className="w-full border p-2 mb-3 rounded" placeholder="Password" onChange={e => setLogin({...login, password: e.target.value})} />
          <button className="w-full bg-blue-600 text-white py-2 rounded">Login</button>
          <p className="text-sm text-center mt-2">Username: admin | Password: vimal123</p>
        </form>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard - Enquiries</h1>
      <div className="space-y-3">
        {enquiries.map(enq => (
          <div key={enq._id} className="bg-white p-4 rounded shadow">
            <p><strong>{enq.name}</strong> ({enq.phone})</p>
            <p>Type: {enq.type} | Service: {enq.service}</p>
            <p>{enq.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
