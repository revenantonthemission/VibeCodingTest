import React, { useState } from 'react';
import { useGyms } from '../contexts/GymDataContext';
import { CrowdLevel, type Gym, type Promotion } from '../types';
import { PencilIcon, TagIcon, TrashIcon } from './Icons';

type Tab = 'info' | 'promotions' | 'feedback';

const GymEditForm: React.FC<{ gym: Gym; onSave: (details: Partial<Gym>) => void; onCancel: () => void; }> = ({ gym, onSave, onCancel }) => {
    const [formData, setFormData] = useState({
        name: gym.name,
        address: gym.address,
        price: gym.price,
        equipment: gym.equipment.join(', '),
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave({
            ...formData,
            price: Number(formData.price) || 0,
            equipment: formData.equipment.split(',').map(item => item.trim()).filter(Boolean),
        });
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md mt-4 space-y-4">
            <h3 className="text-lg font-bold">Editing {gym.name}</h3>
            <div>
                <label className="block text-sm font-medium text-slate-700">Gym Name</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm" />
            </div>
            <div>
                <label className="block text-sm font-medium text-slate-700">Address</label>
                <input type="text" name="address" value={formData.address} onChange={handleChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm" />
            </div>
            <div>
                <label className="block text-sm font-medium text-slate-700">Price ($/month)</label>
                <input type="number" name="price" value={formData.price} onChange={handleChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm" />
            </div>
            <div>
                <label className="block text-sm font-medium text-slate-700">Equipment (comma-separated)</label>
                <textarea name="equipment" value={formData.equipment} onChange={handleChange} rows={3} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm"></textarea>
            </div>
            <div className="flex justify-end space-x-2">
                <button type="button" onClick={onCancel} className="px-4 py-2 text-sm font-medium bg-slate-100 rounded-md">Cancel</button>
                <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md">Save Changes</button>
            </div>
        </form>
    );
}

const PromotionForm: React.FC<{ gymId: number; onSave: (gymId: number, promo: Omit<Promotion, 'id'>) => void; onCancel: () => void; }> = ({ gymId, onSave, onCancel }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if(title && description) {
            onSave(gymId, { title, description });
        }
    }
    
    return (
        <form onSubmit={handleSubmit} className="bg-white p-4 rounded-lg shadow-sm mt-4 space-y-3 border border-indigo-200">
             <h4 className="font-semibold text-slate-800">Add New Promotion</h4>
             <div>
                <label className="block text-xs font-medium text-slate-600">Title</label>
                <input type="text" value={title} onChange={e => setTitle(e.target.value)} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm text-sm" />
            </div>
            <div>
                <label className="block text-xs font-medium text-slate-600">Description</label>
                <input type="text" value={description} onChange={e => setDescription(e.target.value)} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm text-sm" />
            </div>
            <div className="flex justify-end space-x-2">
                <button type="button" onClick={onCancel} className="px-3 py-1 text-xs font-medium bg-slate-100 rounded-md">Cancel</button>
                <button type="submit" className="px-3 py-1 text-xs font-medium text-white bg-indigo-600 rounded-md">Add</button>
            </div>
        </form>
    )
}


export const ManagerDashboard: React.FC = () => {
    const { gyms, updateCrowdLevel, resolveReport, updateGymDetails, addPromotion, deletePromotion, resolveInquiry } = useGyms();
    const [activeTab, setActiveTab] = useState<Tab>('info');
    const [editingGymId, setEditingGymId] = useState<number | null>(null);
    const [addingPromoToGymId, setAddingPromoToGymId] = useState<number | null>(null);

    const allReports = gyms.flatMap(gym => 
        (gym.reports || []).map(report => ({ ...report, gymName: gym.name, gymId: gym.id }))
    ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    
    const allInquiries = gyms.flatMap(gym => 
        (gym.inquiries || []).map(inquiry => ({ ...inquiry, gymName: gym.name, gymId: gym.id }))
    ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    const openReports = allReports.filter(r => !r.resolved);
    const resolvedReports = allReports.filter(r => r.resolved);
    const openInquiries = allInquiries.filter(i => !i.resolved);
    const resolvedInquiries = allInquiries.filter(i => i.resolved);

    const handleSaveGymDetails = (details: Partial<Gym>) => {
        if(editingGymId) {
            updateGymDetails(editingGymId, details);
            setEditingGymId(null);
        }
    }
    
    const handleSavePromotion = (gymId: number, promo: Omit<Promotion, 'id'>) => {
        addPromotion(gymId, promo);
        setAddingPromoToGymId(null);
    }

    const tabClasses = (tab: Tab) => `px-1 pb-4 text-sm font-medium border-b-2 cursor-pointer ${activeTab === tab ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}`;

    return (
        <div className="p-4 sm:p-6 md:p-8">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Manager Dashboard</h1>
                <p className="mt-2 text-lg text-slate-600">
                    Update gym information and manage user feedback.
                </p>

                <div className="mt-8 border-b border-slate-200">
                    <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                        <span onClick={() => setActiveTab('info')} className={tabClasses('info')}>Gym Info & Crowd</span>
                        <span onClick={() => setActiveTab('promotions')} className={tabClasses('promotions')}>Promotions</span>
                        <span onClick={() => setActiveTab('feedback')} className={tabClasses('feedback')}>User Feedback</span>
                    </nav>
                </div>

                <div className="mt-8">
                    {activeTab === 'info' && (
                        <div>
                            <h2 className="text-2xl font-bold text-slate-800 mb-4">Manage Gym Info</h2>
                             <div className="bg-white rounded-lg shadow overflow-hidden">
                                <table className="min-w-full divide-y divide-slate-200">
                                    <thead className="bg-slate-50">
                                        <tr>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Gym Name</th>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Current Crowd Level</th>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Update Level</th>
                                            <th scope="col" className="relative px-6 py-3"><span className="sr-only">Edit</span></th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-slate-200">
                                        {gyms.map(gym => (
                                            <React.Fragment key={gym.id}>
                                                <tr>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{gym.name}</td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{gym.crowdLevel}</td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                                        <select value={gym.crowdLevel} onChange={(e) => updateCrowdLevel(gym.id, e.target.value as CrowdLevel)} className="rounded-md border-slate-300 text-sm">
                                                            <option value={CrowdLevel.Low}>Low</option>
                                                            <option value={CrowdLevel.Medium}>Medium</option>
                                                            <option value={CrowdLevel.High}>High</option>
                                                        </select>
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                        <button onClick={() => setEditingGymId(gym.id === editingGymId ? null : gym.id)} className="text-indigo-600 hover:text-indigo-900">
                                                            <PencilIcon className="w-5 h-5" />
                                                        </button>
                                                    </td>
                                                </tr>
                                                {editingGymId === gym.id && (
                                                    <tr>
                                                        <td colSpan={4} className="p-0">
                                                            <GymEditForm gym={gym} onSave={handleSaveGymDetails} onCancel={() => setEditingGymId(null)} />
                                                        </td>
                                                    </tr>
                                                )}
                                            </React.Fragment>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                    {activeTab === 'promotions' && (
                         <div>
                            <h2 className="text-2xl font-bold text-slate-800 mb-4">Manage Promotions</h2>
                            <div className="space-y-6">
                                {gyms.map(gym => (
                                    <div key={gym.id} className="bg-white p-4 rounded-lg shadow">
                                        <h3 className="font-bold text-slate-900">{gym.name}</h3>
                                        <div className="mt-2 space-y-2">
                                            {(gym.promotions || []).map(promo => (
                                                <div key={promo.id} className="flex justify-between items-center bg-slate-50 p-2 rounded">
                                                    <div>
                                                        <p className="font-semibold text-sm text-slate-800">{promo.title}</p>
                                                        <p className="text-xs text-slate-500">{promo.description}</p>
                                                    </div>
                                                    <button onClick={() => deletePromotion(gym.id, promo.id)} className="text-red-500 hover:text-red-700 p-1 rounded-full hover:bg-red-100">
                                                        <TrashIcon className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            ))}
                                            {(gym.promotions?.length || 0) === 0 && <p className="text-sm text-slate-400">No active promotions.</p>}
                                        </div>
                                        {addingPromoToGymId === gym.id ? (
                                            <PromotionForm gymId={gym.id} onSave={handleSavePromotion} onCancel={() => setAddingPromoToGymId(null)} />
                                        ) : (
                                            <button onClick={() => setAddingPromoToGymId(gym.id)} className="mt-4 text-sm font-semibold text-indigo-600 hover:text-indigo-800 flex items-center">
                                                <TagIcon className="w-4 h-4 mr-2" /> Add Promotion
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                    {activeTab === 'feedback' && (
                         <div>
                            <h2 className="text-2xl font-bold text-slate-800 mb-4">User Feedback</h2>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                <div className="space-y-6">
                                    <h3 className="text-xl font-semibold text-slate-700">Open Inquiries ({openInquiries.length})</h3>
                                    {openInquiries.length > 0 ? (
                                        openInquiries.map(inquiry => (
                                            <div key={inquiry.id} className="bg-white p-4 rounded-lg shadow border border-blue-300">
                                                <div className="flex justify-between items-start">
                                                    <div>
                                                        <p className="font-semibold text-slate-800">{inquiry.gymName}</p>
                                                        <p className="text-sm text-slate-500">From: {inquiry.name} ({inquiry.email})</p>
                                                        <p className="mt-2 text-slate-700">{inquiry.message}</p>
                                                    </div>
                                                    <button onClick={() => resolveInquiry(inquiry.gymId, inquiry.id)} className="bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded-full">Mark as Resolved</button>
                                                </div>
                                            </div>
                                        ))
                                    ) : <p className="text-slate-500">No open inquiries.</p>}
                                </div>
                                <div className="space-y-6">
                                    <h3 className="text-xl font-semibold text-slate-700">Open Reports ({openReports.length})</h3>
                                    {openReports.length > 0 ? (
                                        openReports.map(report => (
                                            <div key={report.id} className="bg-white p-4 rounded-lg shadow border border-yellow-300">
                                                <div className="flex justify-between items-start">
                                                    <div>
                                                        <p className="font-semibold text-slate-800">{report.gymName}</p>
                                                        <p className="mt-2 text-slate-700">{report.issue}</p>
                                                    </div>
                                                    <button onClick={() => resolveReport(report.gymId, report.id)} className="bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded-full">Mark as Resolved</button>
                                                </div>
                                            </div>
                                        ))
                                    ) : <p className="text-slate-500">No open reports.</p>}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
