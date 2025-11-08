import { useEffect, useMemo, useState } from 'react'
import './App.css'
import './easyshop.css'

function App() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    try {
      setDark(localStorage.getItem('theme') === 'dark')
    } catch {}
  }, [])

  useEffect(() => {
    document.body.classList.toggle('darkmode', dark)
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light')
    } catch {}
  }, [dark])

  // Back to top visibility
  const [showTop, setShowTop] = useState(false)
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 200)
    window.addEventListener('scroll', onScroll)
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Fade-in effect
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.product-card, section'))
    els.forEach((el) => el.classList.add('fade-in'))
    const onScroll = () => {
      els.forEach((el) => {
        const rect = el.getBoundingClientRect()
        if (rect.top < window.innerHeight - 40) el.classList.add('visible')
      })
    }
    window.addEventListener('scroll', onScroll)
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Newsletter
  const onSubscribe = (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const input = form.querySelector('input[type="email"]')
    const email = (input?.value || '').trim()
    if (!email) return
    try {
      const subs = JSON.parse(localStorage.getItem('subscribers') || '[]')
      subs.push({ email, createdAt: new Date().toISOString() })
      localStorage.setItem('subscribers', JSON.stringify(subs))
    } catch {}
    if (input) input.value = ''
    alert('Subscribed successfully!')
  }

  const logoUrl = useMemo(
    () => 'https://via.placeholder.com/50x50/111111/ffffff?text=S',
    []
  )

  const staticBase = useMemo(() => (import.meta && import.meta.env && import.meta.env.DEV ? 'http://localhost:5000' : ''), [])

  return (
    <div>
      {/* Navbar */}
      <div className="navbar">
        <div className="brand">
          <img src={logoUrl} alt="ShopEase Logo" />
          <h1>EasyShope</h1>
        </div>
        <div className="nav-links">
          <a href={`${staticBase}/`}>Home</a>
          <a href={`${staticBase}/about.html`}>About</a>
          <a href={`${staticBase}/product2.html`}>ShopNow</a>
          <a href={`${staticBase}/contact.html`}>Contact</a>
          <a href={`${staticBase}/login.html`}>Login</a>
          <a href={`${staticBase}/admin.html`}>Admin</a>
          <a href="#" onClick={(e)=>{e.preventDefault(); setDark((d)=>!d)}} title="Toggle Dark/Light Mode" style={{ marginLeft: 22, fontSize: 20 }}>{dark ? '☀️' : '🌙'}</a>
        </div>
      </div>

      {/* Back to top */}
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          style={{
            position: 'fixed',
            bottom: 30,
            right: 30,
            zIndex: 3000,
            background: '#e82a82',
            color: '#fff',
            border: 'none',
            borderRadius: '50%',
            width: 48,
            height: 48,
            fontSize: 24,
            boxShadow: '0 2px 10px #0002',
            cursor: 'pointer',
          }}
          aria-label="Back to top"
        >
          ↑
        </button>
      )}

      {/* Hero */}
      <div id="home" className="hero">
        <h2>Upgrade Your Shopping Experience</h2>
        <p>Best Tech, Best Prices, Trusted By Thousands</p>
        <button onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}>Shop Now</button>
      </div>

      {/* Features */}
      <section id="features">
        <h3>Why Shop at EasyShope?</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(210px,1fr))', gap: 22, margin: '36px 0' }}>
          <div className="product-card" style={{ boxShadow: 'none' }}>
            <img src="https://via.placeholder.com/90" style={{ maxWidth: 90 }} alt="Trust" />
            <h4>Genuine Products</h4>
            <p>All brands, 100% authentic, latest gadgets.</p>
          </div>
          <div className="product-card" style={{ boxShadow: 'none' }}>
            <img src="https://via.placeholder.com/90" style={{ maxWidth: 90 }} alt="Fast Delivery" />
            <h4>Fast Delivery</h4>
            <p>Get your order to your doorstep in record time.</p>
          </div>
          <div className="product-card" style={{ boxShadow: 'none' }}>
            <img src="https://via.placeholder.com/90" style={{ maxWidth: 90 }} alt="Secure Payment" />
            <h4>Secure Checkout</h4>
            <p>Multiple payment options & 24x7 support.</p>
          </div>
          <div className="product-card" style={{ boxShadow: 'none' }}>
            <img src="https://via.placeholder.com/90" style={{ maxWidth: 90 }} alt="Support" />
            <h4>Support</h4>
            <p>Friendly help when you need it most.</p>
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="products">
        <h3>Featured Products</h3>
        <div className="products">
          <div className="product-card">
            <img src="https://via.placeholder.com/200x150" alt="Product 1" />
            <h4>Wireless Headphones</h4>
            <p>$49.99</p>
          </div>
          <div className="product-card">
            <img src="https://via.placeholder.com/200x150" alt="Product 2" />
            <h4>Smartwatch</h4>
            <p>$89.99</p>
          </div>
          <div className="product-card">
            <img src="https://via.placeholder.com/200x150" alt="Product 3" />
            <h4>Bluetooth Speaker</h4>
            <p>$29.99</p>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="about">
        <h3>About EasyShope</h3>
        <p>
          ShopEase is your reliable destination for the best deals and latest gadgets.
          <br />
          We bring you the top brands at the most affordable prices, making your shopping experience easier, faster, and more enjoyable.
        </p>
      </section>

      {/* Testimonials */}
      <section id="testimonials">
        <h3>What Our Customers Say</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(310px,1fr))', gap: 36, maxWidth: 1000, margin: 'auto' }}>
          <div className="product-card" style={{ padding: '30px 25px 25px', alignItems: 'center' }}>
            <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Customer 1" style={{ width: 72, height: 72, borderRadius: '50%', marginBottom: 17 }} />
            <p>"The shopping experience at ShopEase was fast and hassle-free! Highly recommended."</p>
            <h4 style={{ margin: '15px 0 0', fontSize: 18, color: '#e82a82' }}>Rohit S.</h4>
            <span style={{ color: '#888', fontSize: 14 }}>Verified Buyer</span>
          </div>
          <div className="product-card" style={{ padding: '30px 25px 25px', alignItems: 'center' }}>
            <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Customer 2" style={{ width: 72, height: 72, borderRadius: '50%', marginBottom: 17 }} />
            <p>"Superb support and original products. I got my order in just two days!"</p>
            <h4 style={{ margin: '15px 0 0', fontSize: 18, color: '#e82a82' }}>Pooja K.</h4>
            <span style={{ color: '#888', fontSize: 14 }}>Verified Buyer</span>
          </div>
          <div className="product-card" style={{ padding: '30px 25px 25px', alignItems: 'center' }}>
            <img src="https://randomuser.me/api/portraits/men/85.jpg" alt="Customer 3" style={{ width: 72, height: 72, borderRadius: '50%', marginBottom: 17 }} />
            <p>"Best prices and a wide variety. ShopEase has become my go-to for gadgets!"</p>
            <h4 style={{ margin: '15px 0 0', fontSize: 18, color: '#e82a82' }}>Amit M.</h4>
            <span style={{ color: '#888', fontSize: 14 }}>Repeat Customer</span>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery">
        <h3>Product Gallery</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(210px,1fr))', gap: 22 }}>
          {[
            'https://via.placeholder.com/400x140?text=Earbuds',
            'https://via.placeholder.com/400x140?text=Action+Camera',
            'https://via.placeholder.com/400x140?text=Smartwatch',
            'https://via.placeholder.com/400x140?text=Speakers',
            'https://via.placeholder.com/400x140?text=Combo+Kit',
          ].map((src, i) => (
            <div key={i} className="product-card">
              <img src={src} alt={`Gallery ${i + 1}`} style={{ height: 140, objectFit: 'cover' }} />
              <h4>Featured Item {i + 1}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* Blog */}
      <section id="blog">
        <h3>Latest News & Updates</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 32 }}>
          <div className="product-card" style={{ textAlign: 'left' }}>
            <h4 style={{ color: '#e82a82' }}>How to Choose the Best Wireless Gadgets</h4>
            <p>With so many new gadgets launching every week, find out what really matters when picking your next wireless device for home or work.</p>
            <a href="#" style={{ color: '#ff8008', fontWeight: 'bold' }}>Read More</a>
          </div>
          <div className="product-card" style={{ textAlign: 'left' }}>
            <h4 style={{ color: '#e82a82' }}>Top Deals This Month</h4>
            <p>Check out the hottest deals and exclusive discounts available only on ShopEase this month! Save big and shop smart.</p>
            <a href="#" style={{ color: '#ff8008', fontWeight: 'bold' }}>Read More</a>
          </div>
          <div className="product-card" style={{ textAlign: 'left' }}>
            <h4 style={{ color: '#e82a82' }}>Customer Spotlight: Unboxing ShopEase</h4>
            <p>See what our customers have to say about their first unboxing experience and how it changed their view on online shopping.</p>
            <a href="#" style={{ color: '#ff8008', fontWeight: 'bold' }}>Read More</a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq">
        <h3>Frequently Asked Questions</h3>
        <div style={{ maxWidth: 750, margin: 'auto' }}>
          {[
            ['How do I track my order?', 'Once your order is shipped, you will receive a tracking link by email and SMS. You can also log in and check your order status any time.'],
            ['What payment methods do you accept?', 'We accept all major credit/debit cards, UPI, net banking, and cash on delivery options.'],
            ['Can I return or exchange a product?', "Yes! If you're not satisfied, you can return or exchange your product within 7 days, as per our easy Returns Policy."],
            ['Is my payment information secure?', 'Absolutely. All transactions use 256-bit SSL encryption for total customer security.'],
            ['How do I contact customer support?', 'You can reach us 24x7 via the contact form above or email at support@shopease.com.'],
          ].map(([q, a], i) => (
            <div key={i} className="product-card" style={{ textAlign: 'left', marginBottom: 20 }}>
              <h4 style={{ marginBottom: 7 }}>{q}</h4>
              <p>{a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="contact">
        <h3>Contact Us</h3>
        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea rows={4} placeholder="Your Message" required />
          <button type="submit">Send Message</button>
        </form>
      </section>

      {/* Newsletter */}
      <section id="newsletter">
        <h3>Subscribe to Our Newsletter</h3>
        <p style={{ textAlign: 'center', maxWidth: 650, margin: '10px auto 27px', color: '#666' }}>
          Sign up to receive news, product updates, and special offers directly in your inbox!
        </p>
        <form onSubmit={onSubscribe} style={{ display: 'flex', justifyContent: 'center', gap: 14, maxWidth: 450, margin: 'auto' }}>
          <input type="email" placeholder="Enter your email" required style={{ padding: '12px 16px', borderRadius: 6, border: '1px solid #ccc', flex: 1, fontSize: 16 }} />
          <button type="submit" style={{ background: '#e82a82', color: '#fff', padding: '12px 28px', border: 'none', borderRadius: 6, fontWeight: 'bold', fontSize: 16, cursor: 'pointer' }}>Subscribe</button>
        </form>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p style={{ fontWeight: 'bold' }}>&copy; 2025 ShopEase. All rights reserved.</p>
          <div className="footer-links" style={{ marginTop: 10 }}>
            <a href="#">Privacy Policy</a> | <a href="#">Terms of Service</a> | <a href="#contact">Contact Us</a>
          </div>
          <div className="footer-social" style={{ marginTop: 18 }}>
            <a href="#" style={{ display: 'inline-block', margin: '0 7px', fontSize: 22, verticalAlign: 'middle', color: '#fff' }}>
              <img src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/facebook.svg" alt="Facebook" style={{ height: 22, width: 22, background: '#395693', borderRadius: '50%', padding: 3 }} />
            </a>
            <a href="#" style={{ display: 'inline-block', margin: '0 7px', fontSize: 22, verticalAlign: 'middle', color: '#fff' }}>
              <img src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/twitter.svg" alt="Twitter" style={{ height: 22, width: 22, background: '#1da1f2', borderRadius: '50%', padding: 3 }} />
            </a>
            <a href="#" style={{ display: 'inline-block', margin: '0 7px', fontSize: 22, verticalAlign: 'middle', color: '#fff' }}>
              <img src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/instagram.svg" alt="Instagram" style={{ height: 22, width: 22, background: '#d6249f', borderRadius: '50%', padding: 3 }} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
