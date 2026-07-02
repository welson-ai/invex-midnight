'use client'

import { FileText, Zap, Coins, Globe, ArrowRight } from 'lucide-react'
import { InvoiceCard } from './invoice-card'
import { FAQItem } from './faq-item'
import { motion } from 'framer-motion'

export function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0a0f1e]">
      {/* Hero Section */}
      <section 
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{
          backgroundImage: 'url(/hero-bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0f1e]/90 via-[#0a0f1e]/85 to-[#0a0f1e]/80" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Headline */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div>
                <h1 className="font-display text-5xl md:text-6xl font-bold text-[#f0f4ff] leading-tight text-balance mb-4">
                  Stop Waiting 90 Days to Get Paid.
                </h1>
                <p className="text-lg md:text-xl text-[#8a9bb5] text-balance leading-relaxed">
                  Invex lets African businesses tokenize unpaid invoices and access working capital instantly. Powered by Stellar.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button className="bg-[#00c896] hover:bg-[#00d9a8] text-[#0a0f1e] font-bold px-8 py-3 rounded-full transition-all hover:shadow-lg hover:shadow-[#00c896]/40 hover:scale-105">
                  Get Early Access
                </button>
                <button className="border-2 border-[#00c896] text-[#00c896] hover:bg-[#00c896]/10 font-bold px-8 py-3 rounded-full transition-all hover:scale-105">
                  See How It Works
                </button>
              </div>
            </motion.div>

            {/* Right: Animated Invoice Card */}
            <motion.div
              className="flex justify-center items-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <InvoiceCard autoFlip={true} />
            </motion.div>
          </div>
        </div>

        {/* Stats Pills */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0a0f1e] to-transparent p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-[#111827]/80 backdrop-blur border border-[#1e2d45] rounded-lg px-6 py-3 text-center">
              <p className="font-display text-2xl font-bold text-[#00c896]">$331B</p>
              <p className="text-sm text-[#8a9bb5]">SME Financing Gap in Africa</p>
            </div>
            <div className="bg-[#111827]/80 backdrop-blur border border-[#1e2d45] rounded-lg px-6 py-3 text-center">
              <p className="font-display text-2xl font-bold text-[#f5a623]">60–120 Days</p>
              <p className="text-sm text-[#8a9bb5]">Average Invoice Wait</p>
            </div>
            <div className="bg-[#111827]/80 backdrop-blur border border-[#1e2d45] rounded-lg px-6 py-3 text-center">
              <p className="font-display text-2xl font-bold text-[#00c896]">&lt;5 Seconds</p>
              <p className="text-sm text-[#8a9bb5]">Settlement on Stellar</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-[#0a0f1e] border-t border-[#1e2d45]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-[#f0f4ff] mb-4">How It Works</h2>
            <p className="text-lg text-[#8a9bb5]">Three simple steps to unlock your working capital</p>
          </motion.div>

          <div className="space-y-8">
            {[
              { 
                icon: FileText, 
                title: 'Upload Invoice', 
                desc: 'Submit your unpaid invoice along with basic business details. Invex verifies the invoice against the debtor and prepares it for tokenization. The whole process takes under 2 minutes.' 
              },
              { 
                icon: Zap, 
                title: 'Instant Tokenization', 
                desc: 'Our Soroban smart contract on the Stellar network converts your invoice into a tradeable digital token. Every term — amount, discount rate, repayment date — is locked on-chain. Transparent and tamper-proof.' 
              },
              { 
                icon: Coins, 
                title: 'Get Funded', 
                desc: 'Your invoice token goes live on the Invex marketplace where global investors compete to fund it. Once funded, cash hits your account immediately — no waiting, no paperwork, no collateral required.' 
              },
            ].map((step, idx) => (
              <motion.div
                key={idx}
                className="relative"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.2 }}
                viewport={{ once: true }}
              >
                <div className="flex gap-6 md:gap-8">
                  <div className="flex flex-col items-center flex-shrink-0">
                    <div className="flex justify-center mb-6">
                      <div className="w-16 h-16 bg-[#00c896]/20 rounded-full flex items-center justify-center border border-[#00c896]/50">
                        <step.icon className="text-[#00c896]" size={32} />
                      </div>
                    </div>
                    {idx < 2 && <div className="w-1 flex-1 bg-gradient-to-b from-[#00c896] to-[#00c896]/30 my-4" />}
                  </div>
                  <div className="flex-1 pb-8">
                    <div className="font-display text-3xl font-bold text-[#00c896] mb-2">Step {idx + 1}</div>
                    <h3 className="font-display text-2xl font-bold text-[#f0f4ff] mb-4">{step.title}</h3>
                    <p className="text-[#8a9bb5] leading-relaxed text-lg">{step.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Geographic Ownership Section - Africa Builds. Africa Waits. Invex Changes That. */}
      <section className="py-20 bg-[#111827] border-t border-[#1e2d45]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-[#f0f4ff] mb-4">Africa Builds. Africa Waits. Invex Changes That.</h2>
            <p className="text-lg text-[#8a9bb5]">The scale of the problem and the promise of the solution</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Problem Placard */}
            <motion.div
              className="bg-[#1a2235] border border-[#1e2d45] rounded-2xl p-8 card-hover-glow"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="font-display text-3xl font-bold text-[#f0f4ff] mb-8">Africa's SMEs Are Suffocating for Cash</h3>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-6 py-3">
                  <div className="text-3xl font-display font-bold text-[#00c896] min-w-[70px]">80%</div>
                  <div>
                    <p className="font-semibold text-[#f0f4ff]">Of African SMEs Rejected for Bank Loans</p>
                    <p className="text-sm text-[#8a9bb5]">Traditional finance doesn't work for most African businesses</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-6 py-3">
                  <div className="text-3xl font-display font-bold text-[#f5a623] min-w-[70px]">$3.2T</div>
                  <div>
                    <p className="font-semibold text-[#f0f4ff]">Tied Up in Unpaid Invoices</p>
                    <p className="text-sm text-[#8a9bb5]">Across Africa, working capital is locked in payment cycles</p>
                  </div>
                </div>

                <div className="flex items-center space-x-6 py-3">
                  <div className="text-3xl font-display font-bold text-[#00c896] min-w-[100px]">112 Days</div>
                  <div>
                    <p className="font-semibold text-[#f0f4ff]">Average Payment Cycle</p>
                    <p className="text-sm text-[#8a9bb5]">SMEs wait months for payment</p>
                  </div>
                </div>

                <div className="flex items-center space-x-6 py-3">
                  <div className="text-3xl font-display font-bold text-[#ff5c5c] min-w-[100px]">25–30%</div>
                  <div>
                    <p className="font-semibold text-[#f0f4ff]">Interest Rates</p>
                    <p className="text-sm text-[#8a9bb5]">When finance IS available—predatory pricing</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Solution Placard */}
            <motion.div
              className="bg-[#1a2235] border border-[#1e2d45] rounded-2xl p-8 card-hover-glow flex flex-col justify-center space-y-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <p className="text-[#8a9bb5] text-lg leading-relaxed">
                The money is earned. The work is done. The invoice is sent. But the cash hasn't arrived — and it won't for 90 days.
              </p>
              <p className="text-[#8a9bb5] text-lg leading-relaxed">
                Banks say no. Microfinance charges 30%. Government and corporate clients pay last.
              </p>
              <p className="text-[#f0f4ff] text-lg leading-relaxed font-semibold border-l-4 border-[#00c896] pl-4">
                Invex turns that invoice into immediate cash — using Stellar's blockchain to create the trust that banks require, without the collateral they demand.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Who It's For */}
      <section className="py-20 bg-[#0a0f1e] border-t border-[#1e2d45]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-[#f0f4ff] mb-4">Who It's For</h2>
            <p className="text-lg text-[#8a9bb5]">Built for African businesses and global investors</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                image: '/sme-owner.jpg',
                title: 'SME Owner',
                desc: "You've done the work. You've sent the invoice. You shouldn't have to wait.",
              },
              {
                image: '/supplier.jpg',
                title: 'Supplier to Corporates',
                desc: "Your cash flow shouldn't depend on their payment schedule.",
              },
              {
                image: '/investor.jpg',
                title: 'Global Investor',
                desc: 'Earn yield on short-term, asset-backed instruments from emerging markets.',
              },
            ].map((card, idx) => (
              <motion.div
                key={idx}
                className="overflow-hidden rounded-2xl border border-[#1e2d45] hover:border-[#00c896]/50 card-hover-glow transition-all"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.2 }}
                viewport={{ once: true }}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e]/80 to-transparent" />
                </div>
                <div className="bg-[#1a2235] p-6">
                  <h3 className="font-display text-2xl font-bold text-[#f0f4ff] mb-2">{card.title}</h3>
                  <p className="text-[#8a9bb5]">{card.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-[#111827] border-t border-[#1e2d45]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-[#f0f4ff] mb-4">Trusted by African Businesses</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { initials: 'WM', name: 'Wanjiku M.', location: 'Nairobi, Kenya', quote: 'We used to wait 3 months. Now we get funded the same day we send the invoice.' },
              { initials: 'CO', name: 'Chidi O.', location: 'Lagos, Nigeria', quote: 'Finally a financing tool that doesn\'t ask for collateral I don\'t have.' },
              { initials: 'AD', name: 'Amara D.', location: 'Accra, Ghana', quote: 'As an investor, the returns are solid and the smart contracts give me full transparency.' },
            ].map((test, idx) => (
              <motion.div
                key={idx}
                className="bg-[#1a2235] border border-[#1e2d45] rounded-lg p-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.2 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-600 to-emerald-400 flex items-center justify-center text-white font-bold">
                    {test.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-[#f0f4ff]">{test.name}</p>
                    <p className="text-xs text-[#8a9bb5]">{test.location}</p>
                  </div>
                </div>
                <p className="text-[#8a9bb5] italic">&quot;{test.quote}&quot;</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-[#0a0f1e] border-t border-[#1e2d45]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-[#f0f4ff] mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-[#8a9bb5]">Everything you need to know about Invex</p>
          </motion.div>

          <div className="space-y-3">
            {[
              {
                q: 'How long does it take to get funded?',
                a: 'Invex processes invoices in less than 5 seconds on the Stellar blockchain. After verification, funds are in your wallet immediately—often on the same day.',
              },
              {
                q: 'What fees does Invex charge?',
                a: 'We charge a small platform fee (2-3%) plus the invoice discount rate you set. No hidden fees, no surprise charges.',
              },
              {
                q: 'Do I need collateral?',
                a: 'No. Your invoice itself is the collateral. Investors fund you based on the quality of your customer (the debtor), not on your personal or business assets.',
              },
              {
                q: 'Is my business data safe?',
                a: 'Yes. All transactions are secured by Stellar\'s blockchain and encrypted end-to-end. We never share your customer list or pricing with anyone.',
              },
              {
                q: 'Can I use Invex if my customer is a government agency?',
                a: 'Absolutely. Government invoices are highly attractive to investors because payment is guaranteed. In fact, they often fund faster.',
              },
              {
                q: 'What currencies does Invex support?',
                a: 'We currently support KES, NGN, GHS, USD, and UGX. More currencies coming soon as we expand across Africa.',
              },
            ].map((faq, idx) => (
              <FAQItem key={idx} question={faq.q} answer={faq.a} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#00c896] to-[#0099ff] border-t border-[#1e2d45]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">Ready to unlock your cash flow?</h2>
          <p className="text-lg text-white/90 mb-8">Join African businesses and global investors on Invex.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-[#00c896] font-bold px-8 py-4 rounded-full hover:shadow-lg hover:shadow-white/30 transition-all flex items-center justify-center gap-2 group hover:scale-105">
              Get Early Access
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="bg-white/20 hover:bg-white/30 text-white font-bold px-8 py-4 rounded-full backdrop-blur transition-all hover:scale-105">
              View Docs
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0a0f1e] border-t border-[#1e2d45] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-[#00c896] rounded-lg flex items-center justify-center">
                  <span className="font-display font-bold text-[#0a0f1e]">I</span>
                </div>
                <span className="font-display font-bold text-[#f0f4ff]">Invex</span>
              </div>
              <p className="text-[#8a9bb5] text-sm">Your invoices. Instant capital.</p>
            </div>
            <div>
              <p className="font-semibold text-[#f0f4ff] mb-4">Product</p>
              <ul className="space-y-2 text-[#8a9bb5] text-sm">
                <li><a href="#" className="hover:text-[#00c896] transition-colors">For SMEs</a></li>
                <li><a href="#" className="hover:text-[#00c896] transition-colors">For Investors</a></li>
                <li><a href="#" className="hover:text-[#00c896] transition-colors">Docs</a></li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-[#f0f4ff] mb-4">Company</p>
              <ul className="space-y-2 text-[#8a9bb5] text-sm">
                <li><a href="#" className="hover:text-[#00c896] transition-colors">About</a></li>
                <li><a href="#" className="hover:text-[#00c896] transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-[#00c896] transition-colors">Blog</a></li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-[#f0f4ff] mb-4">Legal</p>
              <ul className="space-y-2 text-[#8a9bb5] text-sm">
                <li><a href="#" className="hover:text-[#00c896] transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-[#00c896] transition-colors">Terms</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-[#1e2d45] pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <p className="text-[#8a9bb5] text-sm">© 2025 Invex. Made for African Business.</p>
              <div className="flex items-center space-x-2 mt-4 md:mt-0 text-[#8a9bb5] text-sm">
                <span>Built on</span>
                <span className="font-display font-bold text-[#00c896]">Stellar</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
