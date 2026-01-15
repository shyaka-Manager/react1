import React, {useState} from 'react';
import api from '../api/axiosConfig';

export default function Reports(){
  const [month, setMonth] = useState('');
  const [rows, setRows] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const load = async () => {
    if (!month || !/^\d{4}-\d{2}$/.test(month)) {
      setError('Please enter month in YYYY-MM format');
      return;
    }
    try {
      setLoading(true);
      setError('');
      const res = await api.get('/reports/monthly', { params: { month } });
      setRows(res.data);
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to load report');
      setRows([]);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Monthly Payroll Report</h2>
      
      <div className="mb-6 flex items-center gap-4">
        <input 
          type="month"
          placeholder="YYYY-MM" 
          value={month} 
          onChange={e=>setMonth(e.target.value)} 
          className="block rounded-md border border-gray-200 px-3 py-2 text-sm w-48 bg-white"
        />
        <button 
          onClick={load} 
          disabled={loading}
          className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-md"
        >
          {loading ? 'Loading...' : 'Generate'}
        </button>
      </div>
      
      {error && <div className="text-red-600 mb-4 p-3 bg-red-50 rounded">{error}</div>}
      
      {rows.length > 0 && (
        <div className="overflow-x-auto">
          <table className="table-root">
            <thead>
              <tr>
                <th>Name</th>
                <th>Position</th>
                <th>Department</th>
                <th>Net Salary</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r,i)=> (
                <tr key={i}>
                  <td>{r.FirstName} {r.LastName}</td>
                  <td>{r.Position}</td>
                  <td>{r.Department}</td>
                  <td>${r.NetSalary?.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      
      {rows.length === 0 && !error && (
        <div className="text-center text-gray-500 py-8">Select a month and click Generate to view the report</div>
      )}
    </div>
  );
}
