import Image from "next/image";

const trending = [
  ["CosRx Advanced Snail 92 All in One Cream", "₦17,500", "/images/product-1.jpg"],
  ["CosRx Advanced Snail 96 Mucin Essence", "₦20,834", "/images/product-2.jpg"],
  ["Danessa Myricks Yummy Skin Blush", "₦74,600", "/images/product-3.jpg"],
  ["Uncover Sunscreen SPF 50", "₦16,045", "/images/product-4.jpg"],
  ["Topicals Faded Eye Masks", "₦36,300", "/images/product-5.jpg"],
];

const collections = [
  ["Good Skin Days Start With DANG!", "Good formulations, thoughtful essentials and a fresh addition to your beauty ritual", "/images/editorial-1.jpg"],
  ["Cerave For Every Skin Type", "Rooted in science, developed with dermatologists. Choose the right Cerave cleanser for your skin.", "/images/editorial-2.jpg"],
  ["Meet Uncover's Bestselling Sunscreen", "Made for everyday wear, this lightweight sunscreen delivers invisible protection without the cast.", "/images/editorial-3.jpg"],
];

function SearchIcon(){ return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg>; }
function PersonIcon(){ return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7" r="4"/><path d="M4.5 21c.8-5 3.3-7.5 7.5-7.5s6.7 2.5 7.5 7.5"/></svg>; }
function HeartIcon(){ return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg>; }
function BagIcon(){ return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1.2 12H6.2L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/><circle cx="18" cy="20" r="2.3" fill="currentColor" stroke="none"/></svg>; }

export default function Home() {
  return (
    <main>
      <header>
        <div className="topbar">
          <a className="logo" href="#" aria-label="BeautyHut home"><span>Beauty</span><strong>Hut</strong></a>
          <form className="search" role="search"><input aria-label="Search" placeholder="Search for a product or brand" /><button aria-label="Search"><SearchIcon /></button></form>
          <div className="actions">
            <a href="#"><PersonIcon /> My Account</a><a href="#"><HeartIcon /> Wishlist</a><a href="#"><BagIcon /> Basket</a>
            <button className="lagos">Lagos Store</button>
          </div>
        </div>
        <nav className="nav" aria-label="Main navigation">
          {["Shop","Brands","Skincare","Makeup","Hair & Haircare","Fragrance","Feminine & Personal Care","Supplements","Gifts, Deals & Discounts","The Hut Blog","Gift Cards"].map((item)=><a href="#trending" key={item}>{item}</a>)}
        </nav>
        <div className="benefits"><span>♘ &nbsp; Free Lagos Delivery On Orders Above ₦75,000</span><span>▢ &nbsp; Exclusive Offers On The Beauty Hut App</span><span>▱ &nbsp; Subscribe To Our Mailing List For A Welcome Discount</span></div>
        <div className="notice">Africa&apos;s Ultimate Beauty Destination</div>
        <div className="urgent">⚠ IMPORTANT NOTICE: Due to the high volume of orders, there may be slight delays in order processing and delivery. We appreciate your patience and understanding.</div>
      </header>

      <section className="hero" id="trending">
        <div className="heroCopy"><span>NEW EDIT</span><h1>HUT GIRL<br/>EDIT</h1><p><del>Worth ₦300k</del></p><strong>NOW ₦120,000</strong></div>
        <img src="/images/hero.jpg" alt="Beauty Hut beauty edit" />
      </section>

      <section className="section">
        <h2>TRENDING THIS WEEK</h2>
        <div className="productGrid">
          {trending.map(([name,price,image])=> <article className="product" key={name}><div className="productImage"><img src={image} alt={name}/><button aria-label="Add to wishlist"><HeartIcon /></button></div><h3>{name}</h3><b>{price}</b></article>)}
        </div>
      </section>

      <section className="newIn"><h2>NEW IN!</h2></section>

      <section className="section collections">
        {collections.map(([title,text,image])=> <article key={title}><img src={image} alt={title}/><h3>{title}</h3><p>{text}</p><a href="#">Shop Now</a></article>)}
      </section>

      <footer>
        <div className="footerColumns"><div><h3>Help &amp; Information</h3><a href="#">Delivery Information</a><a href="#">Help</a><a href="#">Contact us</a><a href="#">Track my order</a></div><div><h3>Company Information</h3><a href="#">Terms</a><a href="#">Privacy Policy</a></div><div><h3>FAQs</h3><a href="#">FAQs</a></div></div>
        <form className="newsletter"><h3>Subscribe</h3><input aria-label="First name" placeholder="Your first name"/><div><input aria-label="Email address" placeholder="Your email"/><button>Subscribe</button></div><p>Sign up to be the first to know about our new launches, discounts and events.</p></form>
      </footer>
      <div className="footerBottom"><a className="logo small" href="#"><span>Beauty</span><strong>Hut</strong></a><div><a href="#">Terms</a><a href="#">Privacy</a><a href="#">FAQs</a></div></div>
    </main>
  );
}
