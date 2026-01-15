
import React, {useState, useEffect} from 'react';
import api from '../api/axiosConfig';
import ActionModal from '../components/ActionModal';


export default function Departments() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState({ DepartmentCode: '', DepartmentName: '', GrossSalary: '' });
  const [modal, setModal] = useState({ open: false, record: null });

  useEffect(() => { fetchDepartments(); }, []);
  async function fetchDepartments() {
    const res = await api.get('/departments');
    setList(res.data);
  }
  async function save(e) {
    e.preventDefault();
    await api.post('/departments', form);
    setForm({ DepartmentCode: '', DepartmentName: '', GrossSalary: '' });
    fetchDepartments();
  }

  async function handleDelete(code) {
    if (!window.confirm('Delete this department?')) return;
    await api.delete(`/departments/${code}`);
    fetchDepartments();
  }

  function handleEdit(record) {
    setModal({ open: true, record });
  }

  async function handleModalSave(data) {
    await api.put(`/departments/${modal.record.DepartmentCode}`, data);
    setModal({ open: false, record: null });
    fetchDepartments();
  }

  const fields = [
    { name: 'DepartmentName', label: 'Department Name' },
    { name: 'GrossSalary', label: 'Gross Salary' },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-800">Departments</h2>
      </div>
      <form onSubmit={save} className="space-y-3 mb-4 max-w-md bg-white p-4 rounded-md shadow-sm">
        <input value={form.DepartmentCode} onChange={e => setForm({ ...form, DepartmentCode: e.target.value })} placeholder="Code" required className="block w-full rounded-md border border-gray-200 px-3 py-2 text-sm" />
        <input value={form.DepartmentName} onChange={e => setForm({ ...form, DepartmentName: e.target.value })} placeholder="Name" required className="block w-full rounded-md border border-gray-200 px-3 py-2 text-sm" />
        <input value={form.GrossSalary} onChange={e => setForm({ ...form, GrossSalary: e.target.value })} placeholder="Gross Salary" required className="block w-full rounded-md border border-gray-200 px-3 py-2 text-sm" />
        <div>
          <button className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-md">Save</button>
        </div>
      </form>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 bg-white rounded-md overflow-hidden shadow-sm">
          <thead className="bg-gray-50"><tr><th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Code</th><th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Name</th><th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Gross</th><th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Actions</th></tr></thead>
          <tbody className="bg-white divide-y">
            {list.map(d => <tr key={d.DepartmentCode} className="hover:bg-gray-50">
              <td className="px-4 py-3 text-sm">{d.DepartmentCode}</td>
              <td className="px-4 py-3 text-sm">{d.DepartmentName}</td>
              <td className="px-4 py-3 text-sm">{d.GrossSalary}</td>
              <td className="px-4 py-3 text-sm">
                <button onClick={() => handleEdit(d)} className="mr-2 inline-flex items-center px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-200 rounded-md text-sm">Edit</button>
                <button onClick={() => handleDelete(d.DepartmentCode)} className="inline-flex items-center px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-200 rounded-md text-sm">Delete</button>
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
        title="Edit Department"
      />
    </div>
  );
}
