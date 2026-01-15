
import React, {useState, useEffect} from 'react';
import api from '../api/axiosConfig';
import ActionModal from '../components/ActionModal';


export default function Employees() {
  const [list, setList] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState({ FirstName: '', LastName: '', Position: '', Address: '', Telephone: '', Gender: 'Male', hiredDate: '', DepartmentCode: '' });
  const [modal, setModal] = useState({ open: false, record: null });

  useEffect(() => { fetchAll(); }, []);
  async function fetchAll() {
    const [dRes, eRes] = await Promise.all([api.get('/departments'), api.get('/employees')]);
    setDepartments(dRes.data); setList(eRes.data);
  }

  async function save(e) {
    e.preventDefault();
    await api.post('/employees', form);
    setForm({ FirstName: '', LastName: '', Position: '', Address: '', Telephone: '', Gender: 'Male', hiredDate: '', DepartmentCode: '' });
    fetchAll();
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this employee?')) return;
    await api.delete(`/employees/${id}`);
    fetchAll();
  }

  function handleEdit(record) {
    setModal({ open: true, record });
  }

  async function handleModalSave(data) {
    await api.put(`/employees/${modal.record.employeeNumber}`, data);
    setModal({ open: false, record: null });
    fetchAll();
  }

  const fields = [
    { name: 'FirstName', label: 'First Name' },
    { name: 'LastName', label: 'Last Name' },
    { name: 'Position', label: 'Position' },
    { name: 'Address', label: 'Address' },
    { name: 'Telephone', label: 'Telephone' },
    { name: 'Gender', label: 'Gender', type: 'select', options: [
      { value: 'Male', label: 'Male' },
      { value: 'Female', label: 'Female' },
      { value: 'Other', label: 'Other' },
    ] },
    { name: 'hiredDate', label: 'Hired Date', type: 'date' },
    { name: 'DepartmentCode', label: 'Department', type: 'select', options: [
      { value: '', label: 'Choose Department' },
      ...departments.map(d => ({ value: d.DepartmentCode, label: d.DepartmentName }))
    ] },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-800">Employees</h2>
      </div>
      <form onSubmit={save} className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4 bg-white p-4 rounded-md shadow-sm">
        <input value={form.FirstName} onChange={e => setForm({ ...form, FirstName: e.target.value })} placeholder="First Name" className="block w-full rounded-md border border-gray-200 px-3 py-2 text-sm" required />
        <input value={form.LastName} onChange={e => setForm({ ...form, LastName: e.target.value })} placeholder="Last Name" className="block w-full rounded-md border border-gray-200 px-3 py-2 text-sm" required />
        <input value={form.Position} onChange={e => setForm({ ...form, Position: e.target.value })} placeholder="Position" className="block w-full rounded-md border border-gray-200 px-3 py-2 text-sm" />
        <input value={form.Address} onChange={e => setForm({ ...form, Address: e.target.value })} placeholder="Address" className="block w-full rounded-md border border-gray-200 px-3 py-2 text-sm" />
        <input value={form.Telephone} onChange={e => setForm({ ...form, Telephone: e.target.value })} placeholder="Telephone" className="block w-full rounded-md border border-gray-200 px-3 py-2 text-sm" />
        <select value={form.Gender} onChange={e => setForm({ ...form, Gender: e.target.value })} className="block w-full rounded-md border border-gray-200 px-3 py-2 text-sm">
          <option>Male</option><option>Female</option><option>Other</option>
        </select>
        <input type="date" value={form.hiredDate} onChange={e => setForm({ ...form, hiredDate: e.target.value })} className="block w-full rounded-md border border-gray-200 px-3 py-2 text-sm" />
        <select value={form.DepartmentCode} onChange={e => setForm({ ...form, DepartmentCode: e.target.value })} className="block w-full rounded-md border border-gray-200 px-3 py-2 text-sm">
          <option value="">Choose Department</option>
          {departments.map(d => <option key={d.DepartmentCode} value={d.DepartmentCode}>{d.DepartmentName}</option>)}
        </select>
        <div className="col-span-full flex justify-end">
          <button className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-md">Save Employee</button>
        </div>
      </form>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 bg-white rounded-md overflow-hidden shadow-sm">
          <thead className="bg-gray-50"><tr><th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">#</th><th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Name</th><th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Position</th><th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Dept</th><th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Actions</th></tr></thead>
          <tbody className="bg-white divide-y">
            {list.map(e => <tr key={e.employeeNumber} className="hover:bg-gray-50">
              <td className="px-4 py-3 text-sm">{e.employeeNumber}</td>
              <td className="px-4 py-3 text-sm">{e.FirstName} {e.LastName}</td>
              <td className="px-4 py-3 text-sm">{e.Position}</td>
              <td className="px-4 py-3 text-sm">{e.DepartmentName}</td>
              <td className="px-4 py-3 text-sm">
                <button onClick={() => handleEdit(e)} className="mr-2 inline-flex items-center px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-200 rounded-md text-sm">Edit</button>
                <button onClick={() => handleDelete(e.employeeNumber)} className="inline-flex items-center px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-200 rounded-md text-sm">Delete</button>
              </td>
            </tr>)}
          </tbody>
        </table>
      </div>
      <ActionModal
        open={modal.open}
        onClose={() => setModal({ open: false, record: null })}
        onSave={handleModalSave}
        initial={modal.record}
        fields={fields}
        title="Edit Employee"
      />
    </div>
  );
}
