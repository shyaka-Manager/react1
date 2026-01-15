import React, {useState, useEffect} from 'react';
import api from '../api/axiosConfig';

export default function Salaries(){
  const [employees, setEmployees] = useState([]);
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState({employeeNumber:'', month:'', GrossSalary:'', TotalDeduction:''});

  useEffect(()=>{ fetch(); },[]);
  async function fetch(){
    const [eRes, sRes] = await Promise.all([api.get('/employees'), api.get('/salaries')]);
    setEmployees(eRes.data);
    setRecords(sRes.data);
  }

  async function save(e){
    e.preventDefault();
    await api.post('/salaries', form);
    setForm({employeeNumber:'', month:'', GrossSalary:'', TotalDeduction:''});
    fetch();
  }

  async function del(id){
    if(!confirm('Delete salary?')) return;
    await api.delete(`/salaries/${id}`);
    fetch();
  }

  async function update(id){
    const GrossSalary = prompt('GrossSalary?');
    const TotalDeduction = prompt('TotalDeduction?');
    if(GrossSalary==null) return;
    await api.put(`/salaries/${id}`, {GrossSalary, TotalDeduction, month: '2025-11'});
    fetch();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-800">Salary</h2>
      </div>
      <form onSubmit={save} className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-4 bg-white p-4 rounded-md shadow-sm">
        <select value={form.employeeNumber} onChange={e=>setForm({...form, employeeNumber:e.target.value})} required className="block w-full rounded-md border border-gray-200 px-3 py-2 text-sm">
          <option value="">Choose Employee</option>
          {employees.map(emp => <option key={emp.employeeNumber} value={emp.employeeNumber}>{emp.FirstName} {emp.LastName}</option>)}
        </select>
        <input value={form.month} onChange={e=>setForm({...form, month:e.target.value})} placeholder="YYYY-MM" required className="block w-full rounded-md border border-gray-200 px-3 py-2 text-sm" />
        <input value={form.GrossSalary} onChange={e=>setForm({...form, GrossSalary:e.target.value})} placeholder="Gross Salary" required className="block w-full rounded-md border border-gray-200 px-3 py-2 text-sm" />
        <input value={form.TotalDeduction} onChange={e=>setForm({...form, TotalDeduction:e.target.value})} placeholder="Total Deduction" required className="block w-full rounded-md border border-gray-200 px-3 py-2 text-sm" />
        <div className="col-span-full flex justify-end">
          <button className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-md">Save Salary</button>
        </div>
      </form>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 bg-white rounded-md overflow-hidden shadow-sm">
          <thead className="bg-gray-50"><tr><th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">ID</th><th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Employee</th><th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Month</th><th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Gross</th><th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Deduction</th><th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Net</th><th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Actions</th></tr></thead>
          <tbody className="bg-white divide-y">
            {records.map(r => <tr key={r.salaryId} className="hover:bg-gray-50"><td className="px-4 py-3 text-sm">{r.salaryId}</td><td className="px-4 py-3 text-sm">{r.FirstName} {r.LastName}</td><td className="px-4 py-3 text-sm">{r.month}</td><td className="px-4 py-3 text-sm">{r.GrossSalary}</td><td className="px-4 py-3 text-sm">{r.TotalDeduction}</td><td className="px-4 py-3 text-sm">{r.NetSalary}</td>
              <td className="px-4 py-3 text-sm"><button onClick={()=>update(r.salaryId)} className="mr-2 inline-flex items-center px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-200 rounded-md text-sm">Edit</button><button onClick={()=>del(r.salaryId)} className="inline-flex items-center px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-200 rounded-md text-sm">Delete</button></td></tr>)}
          </tbody>
        </table>
      </div>
    </div>
  );
}
