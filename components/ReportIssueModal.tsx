import React, { useState } from 'react';
import { XIcon, FlagIcon } from './Icons';

interface ReportIssueModalProps {
    isOpen: boolean;
    onClose: () => void;
    gymName: string;
    onSubmit: (issue: string) => void;
}

export const ReportIssueModal: React.FC<ReportIssueModalProps> = ({ isOpen, onClose, gymName, onSubmit }) => {
    const [issue, setIssue] = useState('');
    const [error, setError] = useState('');

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!issue.trim()) {
            setError('Please describe the issue.');
            return;
        }
        onSubmit(issue);
        alert('Thank you for your feedback! The gym manager will be notified.');
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={onClose}>
            <div className="bg-white rounded-lg shadow-xl w-full max-w-lg relative" onClick={e => e.stopPropagation()}>
                <button onClick={onClose} className="absolute top-3 right-3 text-slate-400 hover:text-slate-600" aria-label="Close modal">
                    <XIcon className="w-6 h-6" />
                </button>
                <div className="p-6">
                    <h2 className="text-2xl font-bold text-slate-900 flex items-center">
                        <FlagIcon className="w-6 h-6 mr-3 text-yellow-600" />
                        Report an Issue
                    </h2>
                    <p className="mt-1 text-slate-500">
                        Spotted something wrong with the details for **{gymName}**? Let us know.
                    </p>
                    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                        <div>
                            <label htmlFor="issue" className="block text-sm font-medium text-slate-700">Describe the issue</label>
                            <textarea 
                                id="issue" 
                                rows={4} 
                                value={issue}
                                onChange={(e) => setIssue(e.target.value)}
                                required 
                                className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                placeholder="e.g., The price is incorrect, this gym is permanently closed, the equipment list is wrong..."
                            ></textarea>
                        </div>
                        {error && <p className="text-sm text-red-600">{error}</p>}
                        <div className="flex justify-end pt-2">
                             <button type="button" onClick={onClose} className="mr-3 px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50">
                                Cancel
                            </button>
                            <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md shadow-sm hover:bg-indigo-700">
                                Submit Report
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};