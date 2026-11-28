import Link from 'next/link'

const base = process.env.NEXT_PUBLIC_BASE_PATH || ''
const features = [
  ['01', 'Point of Sale', 'A fast, clear checkout flow for everyday sales, payments and receipts.'],
  ['02', 'Inventory control', 'Keep products, categories, stock levels and low-stock items together.'],
  ['03', 'Barcode & labels', 'Create product barcodes and printable shelf or package stickers.'],
  ['04', 'Business insights', 'Review sales activity, expenses and useful business summaries.'],
  ['05', 'Customers & team', 'Organise customer details, staff, branches and daily operations.'],
  ['06', 'Works on mobile', 'A responsive workspace designed for desktop, tablet and phone screens.'],
]
const plans = [
  { name: 'Core', price: 'Free', desc: 'Explore the essentials and try the Nexora workflow.', items: ['POS demo workspace', 'Products & inventory', 'Sales and receipts'], featured: false },
  { name: 'Plus', price: 'Coming soon', desc: 'For growing teams that need more ways to work.', items: ['Everything in Core', 'Advanced operations', 'More business insights'], featured: true },
  { name: 'Scale', price: 'Coming soon', desc: 'A broader workspace for multi-location businesses.', items: ['Everything in Plus', 'Multi-branch workflows', 'Expanded team tools'], featured: false },
]
export default function LandingPage() {
  return <main className="landing">
    <header className="landing-nav wrap">
      <a className="landing-brand" href="#top"><span className="brand-symbol">N</span><span>Nexora</span></a>
      <nav><a href="#platform">Platform</a><a href="#features">Features</a><a href="#plans">Plans</a></nav>
      <Link className="nav-cta" href={`${base}/dashboard/`}>Explore demo <span>↗</span></Link>
    </header>
    <section className="hero wrap" id="top">
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-dot"/> BUSINESS, IN BETTER FLOW</div>
        <h1>Run your business.<br/><em>Not around it.</em></h1>
        <p className="hero-lead">Meet a calmer way to manage sales, products, inventory and everyday operations — all in one connected workspace.</p>
        <div className="hero-actions"><Link className="primary-cta" href={`${base}/dashboard/`}>Explore the demo <span>↗</span></Link><a className="text-cta" href="#platform">Discover Nexora <span>↓</span></a></div>
        <div className="hero-note"><span className="note-check">✓</span> A frontend demo · No payment required</div>
      </div>
      <div className="hero-visual" aria-label="Nexora business dashboard preview">
        <div className="visual-glow"/>
        <div className="mock-window">
          <div className="mock-top"><div className="mock-dots"><i/><i/><i/></div><span>NEXORA WORKSPACE</span><b>•••</b></div>
          <div className="mock-body"><aside className="mock-side"><div className="mock-mini-logo">N</div><div className="mock-side-active"/><i/><i/><i/><i/><i/></aside><div className="mock-main"><div className="mock-heading"><div><small>MONDAY, 24 NOVEMBER</small><h3>Good morning, Alex</h3></div><span className="mock-avatar">A</span></div><div className="mock-stats"><div><small>Total sales</small><strong>Rs. 84,250</strong><em>↗ 12.8%</em></div><div><small>Orders</small><strong>128</strong><em>↗ 8.4%</em></div></div><div className="mock-chart"><div className="chart-label"><b>Sales overview</b><small>THIS WEEK</small></div><div className="chart-bars"><i/><i/><i/><i/><i/><i/><i/></div></div><div className="mock-bottom"><div><b>Recent activity</b><span/><span/><span/></div><div><b>Quick actions</b><span/><span/><span/></div></div></div></div>
        </div>
        <div className="floating-tag"><span>✦</span> One workspace. More clarity.</div>
      </div>
    </section>
    <section className="trust-strip"><div className="wrap trust-inner"><span>MADE FOR EVERYDAY BUSINESS</span><b>Retail</b><b>Grocery</b><b>Hospitality</b><b>Growing teams</b></div></section>
    <section className="platform-section wrap" id="platform"><div className="section-kicker">THE NEXORA PLATFORM</div><div className="section-heading"><h2>Everything important.<br/><em>In one place.</em></h2><p>Less switching between tools. More time focused on the work that moves your business forward.</p></div><div className="feature-grid" id="features">{features.map(([n,title,desc])=><article className="feature-card" key={n}><span className="feature-number">{n}</span><div className="feature-icon">{['▦','▤','▥','⌁','♧','◫'][Number(n)-1]}</div><h3>{title}</h3><p>{desc}</p><span className="feature-arrow">↗</span></article>)}</div></section>
    <section className="demo-band"><div className="wrap demo-band-inner"><div><div className="section-kicker light">TAKE A CLOSER LOOK</div><h2>See how your day<br/><em>could feel simpler.</em></h2><p>Step into the interactive Nexora demo and explore the workspace at your own pace.</p></div><Link className="light-cta" href={`${base}/dashboard/`}>Open demo workspace <span>↗</span></Link></div></section>
    <section className="plans-section wrap" id="plans"><div className="section-kicker">SIMPLE START. ROOM TO GROW.</div><div className="section-heading"><h2>Choose your <em>next step.</em></h2><p>Start with the free demo. Additional plans are shown as a preview and are not accepting payments yet.</p></div><div className="plan-grid">{plans.map(plan=><article className={`plan-card ${plan.featured?'plan-featured':''}`} key={plan.name}>{plan.featured&&<span className="plan-badge">COMING SOON</span>}<h3>{plan.name}</h3><div className="plan-price">{plan.price}</div><p>{plan.desc}</p><ul>{plan.items.map(item=><li key={item}><span>✓</span>{item}</li>)}</ul>{plan.name==='Core'?<Link className="plan-button dark" href={`${base}/dashboard/`}>Explore free demo ↗</Link>:<span className="plan-button muted">Not available yet</span>}</article>)}</div></section>
    <footer className="landing-footer"><div className="wrap footer-inner"><a className="landing-brand" href="#top"><span className="brand-symbol">N</span><span>Nexora</span></a><span>Business, in better flow.</span><span>© 2026 Nexora · Frontend demo</span></div></footer>
  </main>
}
