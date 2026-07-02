'use client'

import { Search, ChevronDown } from 'lucide-react'
import { motion } from 'framer-motion'
import { useState } from 'react'

export function Marketplace() {
  const [country, setCountry] = useState('all')
  const [sector, setSector] = useState('all')

  const mockListings = [
    {
      id: 1,
      business: 'Nairobi Fresh Produce Ltd',
      country: '🇰🇪 Kenya',
      sector: 'Food & Agriculture',
      faceValue: 'KES 2.4M',
      discount: 'KES 2.16M',
      return: '+10%',
      duration: '60 days',
      funded: 45,
      isOpen: true,
    },
    {
      id: 2,
      business: 'Chidi Electronics Lagos',
      country: '🇳🇬 Nigeria',
      sector: 'Retail',
      faceValue: 'NGN 4.8M',
      discount: 'NGN 4.32M',
      return: '+8%',
      duration: '45 days',
      funded: 100,
      isOpen: false,
    },
    {
      id: 3,
      business: 'Accra Metro Supplies',
      country: '🇬🇭 Ghana',
      sector: 'Government',
      faceValue: 'GHS 320K',
      discount: 'GHS 281.6K',
      return: '+12%',
      duration: '90 days',
      funded: 20,
      isOpen: true,
    },
    {
      id: 4,
      business: 'Mombasa Port Logistics',
      country: '🇰🇪 Kenya',
      sector: 'Transport',
      faceValue: 'KES 1.1M',
      discount: 'KES 1.01M',
      return: '+9%',
      duration: '30 days',
      funded: 91,
      isOpen: true,
    },
    {
      id: 5,
      business: 'Kampala Medical Supplies',
      country: '🇺🇬 Uganda',
      sector: 'Healthcare',
      faceValue: 'UGX 85M',
      discount: 'UGX 75.65M',
      return: '+11%',
      duration: '75 days',
      funded: 60,
      isOpen: true,
    },
    {
      id: 6,
      business: 'Dar es Salaam Builders',
      country: '🇹🇿 Tanzania',
      sector: 'Construction',
      faceValue: 'TZS 18M',
      discount: 'TZS 16.2M',
      return: '+10%',
      duration: '50 days',
      funded: 0,
      isOpen: true,
    },
  ]

  const filteredListings = mockListings.filter((listing) => {
    if (country !== 'all' && !listing.country.includes(country)) return false
    if (sector !== 'all' && listing.sector !== sector) return false
    return true
  })

  return (
    <div className="min-h-screen bg-[#0a0f1e] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h1 className="font-display text-4xl font-bold text-[#f0f4ff] mb-2">
            Live Invoice Marketplace
          </h1>
          <p className="text-[#8a9bb5]">Asset-backed invoice tokens. Short duration. Transparent terms.</p>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 bg-[#111827] border border-[#1e2d45] rounded-lg p-6">
          <div>
            <p className="text-xs font-semibold text-[#8a9bb5] uppercase tracking-wide mb-1">Total Volume Funded</p>
            <p className="font-display text-2xl font-bold text-[#00c896]">$4.2M</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[#8a9bb5] uppercase tracking-wide mb-1">Active Listings</p>
            <p className="font-display text-2xl font-bold text-[#f0f4ff]">24</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[#8a9bb5] uppercase tracking-wide mb-1">Average Return</p>
            <p className="font-display text-2xl font-bold text-[#f5a623]">9.8%</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[#8a9bb5] uppercase tracking-wide mb-1">Avg Duration</p>
            <p className="font-display text-2xl font-bold text-[#00c896]">52 days</p>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-8 space-y-4 md:space-y-0 md:flex md:items-center md:gap-4">
          <div className="relative flex-1 md:max-w-sm">
            <Search className="absolute left-3 top-3 text-[#8a9bb5]" size={20} />
            <input
              type="text"
              placeholder="Search by business or invoice ID"
              className="w-full bg-[#111827] border border-[#1e2d45] rounded-lg pl-10 pr-4 py-2 text-[#f0f4ff] placeholder-[#8a9bb5] focus:outline-none focus:border-[#00c896]"
            />
          </div>

          <div className="flex gap-2">
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="bg-[#111827] border border-[#1e2d45] rounded-lg px-4 py-2 text-[#f0f4ff] focus:outline-none focus:border-[#00c896]"
            >
              <option value="all">All Countries</option>
              <option value="Kenya">Kenya</option>
              <option value="Nigeria">Nigeria</option>
              <option value="Ghana">Ghana</option>
              <option value="Uganda">Uganda</option>
              <option value="Tanzania">Tanzania</option>
            </select>

            <select
              value={sector}
              onChange={(e) => setSector(e.target.value)}
              className="bg-[#111827] border border-[#1e2d45] rounded-lg px-4 py-2 text-[#f0f4ff] focus:outline-none focus:border-[#00c896]"
            >
              <option value="all">All Sectors</option>
              <option value="Food & Agriculture">Food & Agriculture</option>
              <option value="Retail">Retail</option>
              <option value="Government">Government</option>
              <option value="Transport">Transport</option>
              <option value="Healthcare">Healthcare</option>
              <option value="Construction">Construction</option>
            </select>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredListings.map((listing, idx) => (
            <motion.div
              key={listing.id}
              className={`bg-[#111827] border border-[#1e2d45] rounded-lg p-6 card-hover-glow transition-all ${
                !listing.isOpen ? 'opacity-60' : ''
              }`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="mb-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-semibold text-[#f0f4ff]">{listing.business}</p>
                    <p className="text-sm text-[#8a9bb5]">{listing.country}</p>
                  </div>
                  {!listing.isOpen && (
                    <span className="badge-closed text-xs">Closed</span>
                  )}
                </div>
                <span className="inline-block bg-[#00c896]/10 text-[#00c896] text-xs font-medium px-3 py-1 rounded-full border border-[#00c896]/30">
                  {listing.sector}
                </span>
              </div>

              <div className="space-y-3 mb-4 pb-4 border-b border-[#1e2d45]">
                <div>
                  <p className="text-xs text-[#8a9bb5] font-medium mb-1">Face Value</p>
                  <p className="font-display text-xl font-bold text-[#f0f4ff]">{listing.faceValue}</p>
                </div>
                <div>
                  <p className="text-xs text-[#8a9bb5] font-medium mb-1">Discounted Price</p>
                  <p className="font-display text-lg font-bold text-[#00c896]">
                    {listing.discount}
                    <span className="text-xs text-emerald-400 ml-2">10% discount</span>
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-4 text-center">
                <div>
                  <p className="text-xs text-[#8a9bb5] font-medium mb-1">Return</p>
                  <p className="font-display font-bold text-[#f5a623]">{listing.return}</p>
                </div>
                <div>
                  <p className="text-xs text-[#8a9bb5] font-medium mb-1">Duration</p>
                  <p className="font-display font-bold text-[#f0f4ff]">{listing.duration}</p>
                </div>
                <div>
                  <p className="text-xs text-[#8a9bb5] font-medium mb-1">Funded</p>
                  <p className="font-display font-bold text-[#00c896]">{listing.funded}%</p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="w-full h-2 bg-[#1a2235] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#00c896] to-[#0099ff]"
                    style={{ width: `${listing.funded}%` }}
                  />
                </div>
              </div>

              <button
                disabled={!listing.isOpen}
                className={`w-full py-3 rounded-full font-bold transition-all ${
                  listing.isOpen
                    ? 'bg-[#00c896] hover:bg-[#00d9a8] text-[#0a0f1e] hover:shadow-lg hover:shadow-[#00c896]/30 hover:scale-105'
                    : 'bg-[#1a2235] text-[#8a9bb5] cursor-not-allowed'
                }`}
              >
                {listing.isOpen ? 'Invest Now' : 'Closed'}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
