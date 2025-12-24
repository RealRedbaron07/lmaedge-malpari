import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FileText,
  Upload,
  Download,
  Search,
  Filter,
  Clock,
  CheckCircle2,
  AlertTriangle,
  FolderOpen,
  Eye,
  MoreVertical,
  Sparkles,
  Zap,
} from 'lucide-react';
import { documents, loans } from '../data/mockData';
import { Document } from '../types';

const typeConfig = {
  credit_agreement: {
    label: 'Credit Agreement',
    color: 'text-cyan-400',
    bgColor: 'bg-cyan-500/10',
  },
  compliance_certificate: {
    label: 'Compliance Certificate',
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-500/10',
  },
  financial_statement: {
    label: 'Financial Statement',
    color: 'text-purple-400',
    bgColor: 'bg-purple-500/10',
  },
  esg_report: {
    label: 'ESG Report',
    color: 'text-green-400',
    bgColor: 'bg-green-500/10',
  },
  amendment: {
    label: 'Amendment',
    color: 'text-amber-400',
    bgColor: 'bg-amber-500/10',
  },
  waiver: {
    label: 'Waiver Request',
    color: 'text-rose-400',
    bgColor: 'bg-rose-500/10',
  },
};

const statusConfig = {
  received: {
    label: 'Received',
    icon: CheckCircle2,
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-500/10',
  },
  pending: {
    label: 'Pending',
    icon: Clock,
    color: 'text-amber-400',
    bgColor: 'bg-amber-500/10',
  },
  overdue: {
    label: 'Overdue',
    icon: AlertTriangle,
    color: 'text-rose-400',
    bgColor: 'bg-rose-500/10',
  },
  processing: {
    label: 'Processing',
    icon: Zap,
    color: 'text-cyan-400',
    bgColor: 'bg-cyan-500/10',
  },
};

function formatFileSize(bytes: number): string {
  if (bytes === 0) return '-';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
}

function DocumentRow({ doc }: { doc: Document }) {
  const loan = loans.find(l => l.id === doc.loanId);
  const type = typeConfig[doc.type];
  const status = statusConfig[doc.status];
  const StatusIcon = status.icon;

  return (
    <motion.tr
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="data-row"
    >
      <td className="px-5 py-4">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-lg ${type.bgColor} flex items-center justify-center`}>
            <FileText className={`w-5 h-5 ${type.color}`} />
          </div>
          <div>
            <p className="text-sm text-white font-medium">{doc.name}</p>
            <p className="text-xs text-white/40">{loan?.borrowerName}</p>
          </div>
        </div>
      </td>
      <td className="px-5 py-4">
        <span className={`px-2.5 py-1 rounded-lg text-xs ${type.bgColor} ${type.color}`}>
          {type.label}
        </span>
      </td>
      <td className="px-5 py-4">
        <div className="flex items-center gap-2">
          <StatusIcon className={`w-4 h-4 ${status.color}`} />
          <span className={`text-sm ${status.color}`}>{status.label}</span>
        </div>
      </td>
      <td className="px-5 py-4 text-sm text-white/60">
        {doc.uploadDate 
          ? new Date(doc.uploadDate).toLocaleDateString('en-GB', {
              day: '2-digit',
              month: 'short',
              year: 'numeric'
            })
          : '-'
        }
      </td>
      <td className="px-5 py-4 text-sm text-white/60">
        {doc.dueDate 
          ? new Date(doc.dueDate).toLocaleDateString('en-GB', {
              day: '2-digit',
              month: 'short',
              year: 'numeric'
            })
          : '-'
        }
      </td>
      <td className="px-5 py-4 text-sm text-white/60 num-display">
        {formatFileSize(doc.size)}
      </td>
      <td className="px-5 py-4">
        <div className="flex items-center justify-end gap-2">
          {doc.status === 'received' && (
            <>
              <button className="p-2 hover:bg-white/[0.05] rounded-lg transition-colors" title="View">
                <Eye className="w-4 h-4 text-white/40 hover:text-white" />
              </button>
              <button className="p-2 hover:bg-white/[0.05] rounded-lg transition-colors" title="Download">
                <Download className="w-4 h-4 text-white/40 hover:text-white" />
              </button>
            </>
          )}
          {doc.status === 'pending' && (
            <button className="btn-primary text-xs py-1.5 px-3">
              <Upload className="w-3.5 h-3.5" />
              Upload
            </button>
          )}
          <button className="p-2 hover:bg-white/[0.05] rounded-lg transition-colors">
            <MoreVertical className="w-4 h-4 text-white/40" />
          </button>
        </div>
      </td>
    </motion.tr>
  );
}

export function Documents() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'received' | 'pending' | 'overdue'>('all');

  const filteredDocs = documents.filter(d => {
    if (statusFilter !== 'all' && d.status !== statusFilter) return false;
    if (searchQuery && !d.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const stats = {
    total: documents.length,
    received: documents.filter(d => d.status === 'received').length,
    pending: documents.filter(d => d.status === 'pending').length,
    overdue: documents.filter(d => d.status === 'overdue').length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-white">Document Center</h1>
          <p className="text-white/50 text-sm mt-1">
            Manage loan documents, compliance certificates, and reports
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-secondary">
            <Sparkles className="w-4 h-4" />
            AI Extract
          </button>
          <button className="btn-primary">
            <Upload className="w-4 h-4" />
            Upload Document
          </button>
        </div>
      </div>

      {/* AI Feature Banner */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-emerald-500/10 via-cyan-500/10 to-emerald-500/10 border border-emerald-500/20 rounded-xl p-5 gradient-border"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <h3 className="text-white font-medium">Document Intelligence</h3>
              <p className="text-white/50 text-sm mt-0.5">
                Automatically extract covenant data, key terms, and obligations from uploaded documents using AI
              </p>
            </div>
          </div>
          <button className="btn-primary">
            <Zap className="w-4 h-4" />
            Try Now
          </button>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-xl p-4"
        >
          <div className="flex items-center gap-2 text-white/50 mb-2">
            <FolderOpen className="w-4 h-4" />
            <span className="text-sm">Total Documents</span>
          </div>
          <p className="text-2xl font-semibold text-white">{stats.total}</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="glass rounded-xl p-4"
        >
          <div className="flex items-center gap-2 text-emerald-400/70 mb-2">
            <CheckCircle2 className="w-4 h-4" />
            <span className="text-sm">Received</span>
          </div>
          <p className="text-2xl font-semibold text-emerald-400">{stats.received}</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-xl p-4"
        >
          <div className="flex items-center gap-2 text-amber-400/70 mb-2">
            <Clock className="w-4 h-4" />
            <span className="text-sm">Pending</span>
          </div>
          <p className="text-2xl font-semibold text-amber-400">{stats.pending}</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="glass rounded-xl p-4"
        >
          <div className="flex items-center gap-2 text-rose-400/70 mb-2">
            <AlertTriangle className="w-4 h-4" />
            <span className="text-sm">Overdue</span>
          </div>
          <p className="text-2xl font-semibold text-rose-400">{stats.overdue}</p>
        </motion.div>
      </div>

      {/* Filters & Search */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-white/40" />
            <span className="text-sm text-white/40">Status:</span>
            <div className="flex items-center gap-1">
              {(['all', 'received', 'pending', 'overdue'] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setStatusFilter(s)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    statusFilter === s
                      ? 'bg-white/[0.08] text-white'
                      : 'text-white/50 hover:text-white hover:bg-white/[0.03]'
                  }`}
                >
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input
            type="text"
            placeholder="Search documents..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-field pl-10 w-64"
          />
        </div>
      </div>

      {/* Document Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass rounded-xl overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/[0.05]">
                <th className="text-left text-xs font-medium text-white/40 uppercase tracking-wider px-5 py-3">
                  Document
                </th>
                <th className="text-left text-xs font-medium text-white/40 uppercase tracking-wider px-5 py-3">
                  Type
                </th>
                <th className="text-left text-xs font-medium text-white/40 uppercase tracking-wider px-5 py-3">
                  Status
                </th>
                <th className="text-left text-xs font-medium text-white/40 uppercase tracking-wider px-5 py-3">
                  Upload Date
                </th>
                <th className="text-left text-xs font-medium text-white/40 uppercase tracking-wider px-5 py-3">
                  Due Date
                </th>
                <th className="text-left text-xs font-medium text-white/40 uppercase tracking-wider px-5 py-3">
                  Size
                </th>
                <th className="px-5 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {filteredDocs.map((doc) => (
                <DocumentRow key={doc.id} doc={doc} />
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {filteredDocs.length === 0 && (
        <div className="glass rounded-xl p-12 text-center">
          <FileText className="w-12 h-12 text-white/20 mx-auto mb-4" />
          <p className="text-white/40">No documents match your search</p>
        </div>
      )}
    </div>
  );
}

