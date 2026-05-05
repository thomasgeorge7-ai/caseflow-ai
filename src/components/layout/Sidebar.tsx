import React from 'react';
import { LayoutDashboard, FileText, FolderOpen, Settings, PlusCircle, ShieldAlert } from 'lucide-react';
import Button from '../ui/Button';

const Sidebar: React.FC = () => {
  return (
    <div className="w-64 h-screen bg-white border-r border-slate-200 flex flex-col">
      <div className="p-6">
        <h1 className="text-xl font-bold text-indigo-600 flex items-center">
          <span className="mr-2">⚖️</span> CaseFlow AI
        </h1>
      </div>
      
      <nav className="flex-1 px-4 space-y-1">
        <Button variant="ghost" className="w-full justify-start text-indigo-700 bg-indigo-50">
          <LayoutDashboard className="w-4 h-4 mr-3" />
          Dashboard
        </Button>
        <Button variant="ghost" className="w-full justify-start text-slate-600 hover:bg-slate-50">
          <FolderOpen className="w-4 h-4 mr-3" />
          My Cases
        </Button>
        <Button variant="ghost" className="w-full justify-start text-slate-600 hover:bg-slate-50">
          <FileText className="w-4 h-4 mr-3" />
          Documents
        </Button>
        <Button variant="ghost" className="w-full justify-start text-slate-600 hover:bg-slate-50">
          <Settings className="w-4 h-4 mr-3" />
          Settings
        </Button>
      </nav>
      
      <div className="p-4 border-t border-slate-200">
        <Button className="w-full">
          <PlusCircle className="w-4 h-4 mr-2" />
          New Case
        </Button>
      </div>
      
      <div className="p-4 bg-slate-50 m-4 rounded-xl border border-slate-100">
        <div className="flex items-center text-xs text-rose-600 font-bold mb-2 uppercase tracking-wider">
          <ShieldAlert className="w-3 h-3 mr-1" />
          Legal Disclaimer
        </div>
        <p className="text-[10px] text-slate-500 leading-tight">
          CaseFlow AI is for educational purposes only and does not provide legal advice.
        </p>
      </div>
    </div>
  );
};

export default Sidebar;
