'use client'

import { StatCard } from './stat-card'
import { StatusBadge } from './status-badge'
import { ChevronRight, Upload } from 'lucide-react'

export function Dashboard() {
  const mockInvoices = [
    {
      id: 'INV-2024-0847',
      client: 'Kenya Power & Lighting',
      amount: 'KES 2,400,000',
      xlm: '18,462 XLM',
      status: 'pending' as const,
      created: 'Jun 12, 2025',
    },
    {
      id: 'INV-2024-0831',
      client: 'Nairobi City County',
      amount: 'KES 1,100,000',
      xlm: '8,461 XLM',
      status: 'funded' as const,
      created: 'Jun 3, 2025',
    },
    {
      id: 'INV-2024-0819',
      client: 'Equity Bank Kenya',
      amount: 'KES 750,000',
      xlm: '5,769 XLM',
      status: 'funded' as const,
      created: 'May 28, 2025',
    },
    {
      id: 'INV-2024-0810',
      client: 'KPLC (repeat buyer)',
      amount: 'KES 3,200,000',
      xlm: '24,615 XLM',
      status: 'review' as const,
      created: 'May 20, 2025',
    },
    {
      id: 'INV-2024-0798',
      client: 'Safaricom PLC',
      amount: 'KES 900,000',
      xlm: '6,923 XLM',
      status: 'overdue' as const,
      created: 'May 8, 2025',
    },
  ]

  const mockTransactions = [
    { date: 'Jun 15', desc: 'Funded by Global Investor Pool', amount: '+KES 1,100,000', type: 'credit' },
    { date: 'Jun 12', desc: 'Invoice INV-0847 Tokenized', amount: '', type: 'neutral' },
    { date: 'Jun 3', desc: 'Payout Received from Equity Bank', amount: '+KES 750,000', type: 'credit' },
    { date: 'May 28', desc: 'Platform Fee Deducted', amount: '-KES 7,500', type: 'debit' },
    { date: 'May 20', desc: 'Invoice INV-0810 Under Review', amount: '', type: 'neutral' },
  ]

  return (
    <div className="min-h-screen bg-[#0a0f1e] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome */}
        <div className="mb-12">
          <h1 className="font-display text-4xl font-bold text-[#f0f4ff] mb-2">
            Welcome back, Nairobi Fresh Produce Ltd
          </h1>
          <p className="text-[#8a9bb5]">Manage your invoices and track funding in real-time</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          <StatCard label="Total Invoices Uploaded" value="14" />
          <StatCard label="Total Funded" value="KES 8.2M" accent />
          <StatCard label="Pending Funding" value="KES 2.4M" />
          <StatCard label="Average Days to Fund" value="0.3" accent />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Invoices Table */}
          <div className="lg:col-span-2">
            <div className="bg-[#111827] border border-[#1e2d45] rounded-lg overflow-hidden">
              <div className="px-6 py-4 border-b border-[#1e2d45]">
                <h2 className="font-display text-xl font-bold text-[#f0f4ff]">Active Invoices</h2>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[#1e2d45] bg-[#1a2235]/50">
                      <th className="px-6 py-3 text-left text-xs font-semibold text-[#8a9bb5] uppercase tracking-wide">Invoice ID</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-[#8a9bb5] uppercase tracking-wide">Client</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-[#8a9bb5] uppercase tracking-wide">Amount (KES)</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-[#8a9bb5] uppercase tracking-wide">Amount (XLM)</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-[#8a9bb5] uppercase tracking-wide">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-[#8a9bb5] uppercase tracking-wide">Created</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-[#8a9bb5] uppercase tracking-wide">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockInvoices.map((invoice) => (
                      <tr key={invoice.id} className="border-b border-[#1e2d45] hover:bg-[#1a2235] transition-colors">
                        <td className="px-6 py-4">
                          <span className="font-mono font-semibold text-[#00c896]">{invoice.id}</span>
                        </td>
                        <td className="px-6 py-4 text-[#f0f4ff] text-sm">{invoice.client}</td>
                        <td className="px-6 py-4 font-mono text-[#f0f4ff] text-sm">{invoice.amount}</td>
                        <td className="px-6 py-4 font-mono text-[#f5a623] text-sm font-semibold">{invoice.xlm}</td>
                        <td className="px-6 py-4">
                          <StatusBadge status={invoice.status} />
                        </td>
                        <td className="px-6 py-4 text-[#8a9bb5] text-sm">{invoice.created}</td>
                        <td className="px-6 py-4">
                          <button className="text-[#00c896] hover:text-[#00b87f] transition-colors">
                            <ChevronRight size={20} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Upload Card */}
            <div className="bg-[#1a2235] border-2 border-dashed border-[#1e2d45] rounded-lg p-8 text-center hover:border-[#00c896] transition-colors cursor-pointer group">
              <Upload className="w-8 h-8 text-[#8a9bb5] group-hover:text-[#00c896] mx-auto mb-4 transition-colors" />
              <p className="text-[#f0f4ff] font-semibold mb-2">Have a new invoice?</p>
              <p className="text-sm text-[#8a9bb5] mb-4">Tokenize it in 2 minutes</p>
              <button className="w-full bg-[#00c896] hover:bg-[#00d9a8] text-[#0a0f1e] font-bold py-3 rounded-full transition-all hover:shadow-lg hover:shadow-[#00c896]/30 hover:scale-105">
                Upload Invoice
              </button>
            </div>

            {/* Recent Transactions */}
            <div className="bg-[#111827] border border-[#1e2d45] rounded-lg overflow-hidden">
              <div className="px-6 py-4 border-b border-[#1e2d45]">
                <h3 className="font-display font-bold text-[#f0f4ff]">Recent Transactions</h3>
              </div>

              <div className="divide-y divide-[#1e2d45]">
                {mockTransactions.map((tx, idx) => (
                  <div key={idx} className="px-6 py-4 hover:bg-[#1a2235] transition-colors">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm font-semibold text-[#f0f4ff]">{tx.desc}</p>
                      <p className="text-xs text-[#8a9bb5]">{tx.date}</p>
                    </div>
                    {tx.amount && (
                      <p className={`text-sm font-mono font-bold ${
                        tx.type === 'credit' ? 'text-emerald-400' :
                        tx.type === 'debit' ? 'text-red-400' :
                        'text-[#8a9bb5]'
                      }`}>
                        {tx.amount}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
