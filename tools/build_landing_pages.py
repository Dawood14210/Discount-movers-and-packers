#!/usr/bin/env python3
"""Generate the 9 landing pages + privacy.html + 404.html for Discount Movers & Packers.
Shared header/footer are identical to the hand-written pages. Asserts title/desc
lengths and a minimum of 300 words of copy per landing page."""
import json, re, os

OUT = "/home/user/Discount-movers-and-packers"

GTM_HEAD = """  <!-- Google Tag Manager — TODO(owner): replace GTM-XXXXXXX with the real container ID -->
  <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-XXXXXXX');</script>
  <!-- End Google Tag Manager -->"""

GTM_NOSCRIPT = """  <!-- Google Tag Manager (noscript) -->
  <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-XXXXXXX" height="0" width="0" style="display:none;visibility:hidden" tabindex="-1" title="Google Tag Manager"></iframe></noscript>
  <!-- End Google Tag Manager (noscript) -->"""

SKEL_STYLE = """  <style>
    /* Skeleton loading screen — inline so it paints before the stylesheet arrives.
       Only shown when JS is enabled (html.js); main.js removes it once loaded. */
    .skeleton{position:fixed;inset:0;z-index:9999;background:#F7F7F7;display:none;flex-direction:column}
    html.js .skeleton{display:flex}
    .skeleton.skeleton-done{opacity:0;visibility:hidden;transition:opacity .3s ease,visibility 0s linear .3s}
    .sk-top{height:46px;background:#1B3C89}
    .sk-head{display:flex;align-items:center;justify-content:space-between;gap:20px;padding:16px clamp(15px,4vw,40px);background:#FFF;box-shadow:0 1px 0 rgba(0,0,0,.05)}
    .sk-nav{display:flex;align-items:center;gap:16px}
    .sk-menu{display:none;width:92px;height:38px}
    .sk-hero{flex:1;display:flex;flex-direction:column;justify-content:center;gap:14px;width:100%;max-width:560px;margin:0 auto;padding:0 24px}
    .sk{background:linear-gradient(90deg,#E7EAEF 25%,#F3F5F8 40%,#E7EAEF 55%);background-size:300% 100%;animation:sk-shimmer 1.4s ease-in-out infinite;border-radius:6px}
    .sk-logo{width:168px;height:38px}
    .sk-pill{width:58px;height:12px}
    .sk-kicker{width:190px;height:12px}
    .sk-title{width:72%;height:34px}
    .sk-title.short{width:44%}
    .sk-line{width:88%;height:12px}
    .sk-line.short{width:58%}
    .sk-btns{display:flex;gap:12px;margin-top:10px}
    .sk-btn{width:176px;height:46px}
    .sk-btn.short{width:132px}
    @keyframes sk-shimmer{0%{background-position:100% 0}100%{background-position:0 0}}
    @media (max-width:1024px){.sk-pill{display:none}.sk-menu{display:block}}
    @media (prefers-reduced-motion:reduce){.sk{animation:none;background:#E7EAEF}.skeleton.skeleton-done{transition:none}}
  </style>"""

SKELETON = """  <!-- Skeleton loading screen — removed by main.js once the page has loaded -->
  <div class="skeleton" id="skeleton" aria-hidden="true">
    <div class="sk-top"></div>
    <div class="sk-head">
      <div class="sk sk-logo"></div>
      <div class="sk-nav">
        <div class="sk sk-pill"></div>
        <div class="sk sk-pill"></div>
        <div class="sk sk-pill"></div>
        <div class="sk sk-pill"></div>
        <div class="sk sk-menu"></div>
      </div>
    </div>
    <div class="sk-hero">
      <div class="sk sk-kicker"></div>
      <div class="sk sk-title"></div>
      <div class="sk sk-title short"></div>
      <div class="sk sk-line"></div>
      <div class="sk sk-line short"></div>
      <div class="sk-btns">
        <div class="sk sk-btn"></div>
        <div class="sk sk-btn short"></div>
      </div>
    </div>
  </div>
  <script>/* skeleton failsafe: never hold the loading screen longer than 4 seconds */setTimeout(function(){var s=document.getElementById("skeleton");if(s)s.classList.add("skeleton-done")},4000)</script>"""

TOPBAR = """  <!-- ============ TOP BAR ============ -->
  <div class="topbar">
    <div class="container">
      <span class="topbar-tag">We help you move — across all the UAE</span>
      <div class="topbar-right">
        <a href="mailto:info@discountmovers.ae">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1 .9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
          info@discountmovers.ae
        </a>
        <a href="tel:+971505091592">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
          0505091592
        </a>
        <a href="contact.html" class="btn btn-accent">Free Quote</a>
      </div>
    </div>
  </div>"""

HEADER = """  <!-- ============ HEADER ============ -->
  <header class="header" id="header">
    <div class="container">
      <a href="index.html" class="logo"><img src="assets/img/logo.svg?v=21" alt="Discount Movers &amp; Packers" width="600" height="200"></a>
      <nav class="nav-inline" aria-label="Primary">
        <a href="index.html">Home</a>
        <a href="about.html">About Us</a>
        <a href="services.html">Services</a>
        <a href="services.html#coverage">Coverage</a>
        <a href="contact.html">Contact Us</a>
      </nav>
      <button type="button" class="menu-btn" id="menuOpen" aria-label="Open menu">
        <span class="bars"><span></span><span></span><span></span></span>
        Menu
      </button>
    </div>
  </header>"""

NAV_OVERLAY = """  <!-- ============ OVERLAY NAV (mobile) ============ -->
  <nav class="nav-overlay" id="navOverlay" inert aria-label="Menu">
    <button type="button" class="nav-close" id="menuClose" aria-label="Close menu">&times;</button>
    <div>
      <ul class="nav-list">
        <li><a href="index.html">Home</a></li>
        <li><a href="about.html">About Us</a></li>
        <li><a href="services.html">Services</a></li>
        <li><a href="services.html#coverage">Coverage</a></li>
        <li><a href="contact.html">Contact Us</a></li>
      </ul>
      <div class="nav-contact">
        <p>Need a hand with your move?</p>
        <a href="tel:+971505091592">0505091592</a>
      </div>
    </div>
  </nav>"""

FOOTER = """  <!-- ============ FOOTER ============ -->
  <footer class="footer">
    <div class="footer-services">
      <div class="container">
        <div>
          <h4>Packing</h4>
          <ul>
            <li><a href="packing-services.html">Full Packing</a></li>
            <li><a href="packing-services.html">Partial Packing</a></li>
            <li><a href="packing-services.html">Fragile-Only Packing</a></li>
            <li><a href="packing-services.html">Wardrobe Cartons</a></li>
          </ul>
        </div>
        <div>
          <h4>Shifting</h4>
          <ul>
            <li><a href="house-shifting.html">House Shifting</a></li>
            <li><a href="villa-moves.html">Apartment Moves</a></li>
            <li><a href="villa-moves.html">Villa Moves</a></li>
            <li><a href="office-shifting.html">Office Shifting</a></li>
          </ul>
        </div>
        <div>
          <h4>Handyman</h4>
          <ul>
            <li><a href="handyman-services.html">Furniture Assembly</a></li>
            <li><a href="handyman-services.html">TV Mounting</a></li>
            <li><a href="handyman-services.html">Shelf Installation</a></li>
            <li><a href="handyman-services.html">Minor Repairs</a></li>
          </ul>
        </div>
        <div>
          <h4>Loading</h4>
          <ul>
            <li><a href="house-shifting.html">Loading &amp; Unloading</a></li>
            <li><a href="house-shifting.html">Furniture Dismantling</a></li>
            <li><a href="packing-services.html">Packing Materials</a></li>
          </ul>
        </div>
        <div>
          <h4>Coverage</h4>
          <ul>
            <li><a href="movers-abu-dhabi.html">Movers in Abu Dhabi</a></li>
            <li><a href="movers-dubai.html">Movers in Dubai</a></li>
            <li><a href="movers-sharjah.html">Movers in Sharjah</a></li>
            <li><a href="movers-al-ain.html">Movers in Al Ain</a></li>
            <li><a href="services.html#coverage">All UAE</a></li>
          </ul>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            <li><a href="about.html">About Us</a></li>
            <li><a href="services.html">Services</a></li>
            <li><a href="contact.html">Contact Us</a></li>
            <li><a href="contact.html">Free Quote</a></li>
          </ul>
        </div>
      </div>
    </div>

    <div class="footer-main">
      <div class="container">
        <div class="footer-brand">
          <img src="assets/img/logo-footer.svg?v=21" alt="Discount Movers &amp; Packers" width="600" height="200">
          <p>We help you move. Discount Movers &amp; Packers is your trusted UAE partner for professional packing, shifting and handyman services — reliable crews, careful handling and affordable fixed prices across all seven emirates.</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul class="footer-links">
            <li><a href="index.html">Home</a></li>
            <li><a href="about.html">About Us</a></li>
            <li><a href="services.html">Services</a></li>
            <li><a href="contact.html">Contact Us</a></li>
            <li><a href="contact.html">Free Quote</a></li>
          </ul>
        </div>
        <div>
          <h4>Our Services</h4>
          <ul class="footer-links">
            <li><a href="packing-services.html">Packing Services</a></li>
            <li><a href="house-shifting.html">House Shifting</a></li>
            <li><a href="office-shifting.html">Office Shifting</a></li>
            <li><a href="handyman-services.html">Handyman Services</a></li>
            <li><a href="villa-moves.html">Villa &amp; Apartment Moves</a></li>
          </ul>
        </div>
        <div>
          <h4>Get in Touch</h4>
          <ul class="footer-contact">
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z"/></svg>
              <span>Serving Abu Dhabi, Al Ain, Dubai, Sharjah, Ras Al Khaimah, Fujairah &amp; Ruwais — All UAE</span>
            </li>
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1 .9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
              <a href="mailto:info@discountmovers.ae">info@discountmovers.ae</a>
            </li>
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
              <a href="tel:+971505091592">0505091592</a>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <div class="footer-bottom">
      <div class="container">
        <p>Copyright &copy; <span id="year">2026</span> Discount Movers &amp; Packers. All rights reserved.</p>
        <p class="footer-legal"><a href="privacy.html">Privacy Policy</a></p>
        <!-- TODO(owner): create a real Facebook profile, then add it here.
             Only the WhatsApp link is live for now. -->
        <div class="footer-social">
          <a href="https://wa.me/971505091592" aria-label="WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg></a>
        </div>
      </div>
    </div>
  </footer>"""

FLOATS = """  <!-- ============ FLOATING ACTIONS ============ -->
  <div class="float-actions">
    <a href="contact.html" class="float-btn contact" aria-label="Contact us">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H5.17L4 17.17V4h16v12z"/></svg>
      <span>Contact Us</span>
    </a>
    <a href="https://wa.me/971505091592" class="float-btn whatsapp" target="_blank" rel="noopener" aria-label="WhatsApp">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
      <span>WhatsApp</span>
    </a>
    <a href="tel:+971505091592" class="float-btn phone" aria-label="Call us">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
      <span>0505091592</span>
    </a>
    <a href="mailto:info@discountmovers.ae" class="float-btn email" aria-label="Email us">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1 .9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
      <span>Email Us</span>
    </a>
  </div>"""


def head_block(title, desc, path, robots="index,follow", extra_jsonld=""):
    return f"""  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <script>document.documentElement.classList.add('js');</script>
{SKEL_STYLE}
  <title>{title}</title>
  <meta name="description" content="{desc}">
  <meta name="robots" content="{robots}">
  <link rel="canonical" href="https://[DOMAIN]/{path}">
  <!-- Open Graph -->
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Discount Movers &amp; Packers">
  <meta property="og:title" content="{title}">
  <meta property="og:description" content="{desc}">
  <meta property="og:url" content="https://[DOMAIN]/{path}">
  <meta property="og:image" content="https://[DOMAIN]/assets/img/og-share.jpg">
  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="{title}">
  <meta name="twitter:description" content="{desc}">
  <meta name="twitter:image" content="https://[DOMAIN]/assets/img/og-share.jpg">
  <meta name="theme-color" content="#1B3C89">
  <!-- TODO(owner): replace with the real Search Console verification code -->
  <meta name="google-site-verification" content="[GOOGLE-SITE-VERIFICATION-CODE]">
  <link rel="icon" type="image/svg+xml" href="assets/img/favicon.svg?v=21">
  <link rel="apple-touch-icon" href="assets/img/apple-touch-icon.png">
  <link rel="preload" href="assets/fonts/poppins-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" as="image" href="assets/img/hero-shifting.webp?v=21">
  <link rel="stylesheet" href="assets/css/style.css?v=21">
{GTM_HEAD}
{extra_jsonld}"""


def breadcrumb_schema(crumbs):
    items = [{"@type": "ListItem", "position": i + 1, "name": n, "item": f"https://[DOMAIN]/{p}"}
             for i, (n, p) in enumerate(crumbs)]
    return "  <script type=\"application/ld+json\">\n  " + json.dumps(
        {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": items},
        indent=2) + "\n  </script>"


def faq_schema(faq):
    return "  <script type=\"application/ld+json\">\n  " + json.dumps(
        {"@context": "https://schema.org", "@type": "FAQPage",
         "mainEntity": [{"@type": "Question", "name": q,
                         "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in faq]},
        indent=2) + "\n  </script>"


def picture(img, alt, w, h):
    return f"""            <picture>
              <source type="image/webp" srcset="assets/img/{img}.webp?v=21">
              <img src="assets/img/{img}.jpg?v=21" alt="{alt}" width="{w}" height="{h}" loading="lazy" decoding="async">
            </picture>"""


def make_landing(p):
    crumbs = [("Home", ""), ("Services", "services.html"), (p["crumb"], p["file"])]
    if p["kind"] == "city":
        crumbs = [("Home", ""), (p["crumb"], p["file"])]
    extra = breadcrumb_schema(crumbs) + "\n" + faq_schema(p["faq"])

    faq_html = "\n".join(
        f"""        <details>
          <summary>{q}</summary>
          <div class="faq-a"><p>{a}</p></div>
        </details>""" for q, a in p["faq"])

    related = "\n".join(f'          <a href="{href}">{label}</a>' for label, href in p["related"])

    paras1 = "\n".join(f"          <p>{t}</p>" for t in p["paras1"])
    checklist = "\n".join(
        f'            <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg> {item}</li>'
        for item in p["checklist"])
    paras2 = "\n".join(f"          <p>{t}</p>" for t in p["paras2"])

    crumb_html = " / ".join(
        [f'<a href="index.html">Home</a>'] +
        ([f'<a href="services.html">Services</a>'] if p["kind"] == "service" else []) +
        [p["crumb"].replace("&", "&amp;")])

    html = f"""<!DOCTYPE html>
<html lang="en">
<head>
{head_block(p['title'], p['desc'], p['file'], extra_jsonld=extra)}
</head>
<body>
{GTM_NOSCRIPT}
{SKELETON}
  <a class="skip-link" href="#main">Skip to content</a>

{TOPBAR}

{HEADER}

{NAV_OVERLAY}

  <main id="main">

  <!-- ============ PAGE HERO ============ -->
  <section class="page-hero">
    <div class="container">
      <h1>{p['h1']}</h1>
      <div class="breadcrumb">{crumb_html}</div>
    </div>
  </section>

  <!-- ============ INTRO ============ -->
  <section class="section">
    <div class="container">
      <div class="content-block">
        <div class="content-media reveal">
{picture(p['img'], p['img_alt'], p['img_w'], p['img_h'])}
        </div>
        <div class="reveal">
          <span class="eyebrow">{p['eyebrow']}</span>
          <h2>{p['h2']}</h2>
{paras1}
          <a href="contact.html" class="btn btn-accent">Get a Free Quote</a>
        </div>
      </div>
    </div>
  </section>

  <!-- ============ WHAT'S INCLUDED ============ -->
  <section class="section section-grey">
    <div class="container">
      <h2 class="section-title reveal">{p['checklist_title']}</h2>
      <p class="section-sub reveal">{p['checklist_sub']}</p>
      <ul class="check-list reveal" style="max-width:760px;margin:0 auto;">
{checklist}
          </ul>
{paras2}
    </div>
  </section>

  <!-- ============ FAQ ============ -->
  <section class="section" id="faq">
    <div class="container">
      <h2 class="section-title reveal">Frequently Asked Questions</h2>
      <p class="section-sub reveal">{p['faq_sub']}</p>
      <div class="faq-list reveal">
{faq_html}
      </div>
      <div class="related-links">
          <span class="btn btn-outline-navy" style="pointer-events:none;">Related:</span>
{related}
          <a href="contact.html">Get a Quote</a>
      </div>
    </div>
  </section>

  <!-- ============ CTA ============ -->
  <section class="cta-band">
    <div class="container reveal">
      <h2>Ready to move?</h2>
      <p>Call us now and get your fixed-price quote in minutes.</p>
      <div class="cta-actions">
        <a href="tel:+971505091592" class="btn btn-accent">Call&nbsp;0505091592</a>
        <a href="contact.html" class="btn btn-outline-navy">Get a Quote</a>
      </div>
    </div>
  </section>

  </main>

{FOOTER}

{FLOATS}

  <script src="assets/js/main.js?v=21"></script>
</body>
</html>
"""
    # assertions
    assert len(p["title"]) <= 62, (p["file"], len(p["title"]))
    assert len(p["desc"]) <= 155, (p["file"], len(p["desc"]))
    text = re.sub(r"<[^>]+>", " ", paras1 + " " + " ".join(p["checklist"]) + " " + paras2)
    words = len(re.findall(r"[A-Za-z0-9'\[\]+-]+", text))
    assert words >= 300, (p["file"], f"only {words} words")
    with open(os.path.join(OUT, p["file"]), "w") as f:
        f.write(html)
    print(f"{p['file']:26s} title={len(p['title']):2d}  desc={len(p['desc']):3d}  copy-words={words}")


PAGES = [
  # ---------------- SERVICE PAGES ----------------
  dict(
    file="house-shifting.html", kind="service", crumb="House Shifting",
    title="House Shifting in the UAE | Discount Movers &amp; Packers",
    desc="House shifting across Dubai, Abu Dhabi, Sharjah and all 7 emirates — packing, loading, transport and setup by trained crews. Free fixed quote.",
    h1="House Shifting Services in the UAE",
    eyebrow="House shifting", h2="One crew, door to door, across all seven emirates",
    img="hero-shifting", img_alt="Moving crew carrying furniture during a house move", img_w=1600, img_h=900,
    paras1=[
      "Moving home should feel like an upgrade, not an ordeal. Discount Movers &amp; Packers handles complete house shifting across all seven emirates — from a studio in Sharjah to a family villa in Abu Dhabi — with one trained crew from door to door.",
      "One team packs, dismantles, loads, transports, unloads and places everything where you want it in your new home. You get a fixed, all-in quote before moving day, so the price you agree is the price you pay — no fuel surprises and no stair charges appearing later.",
      "Every item travels wrapped and secured — sofas in plastic wrap, mattresses in covers, glass and electronics in blankets and cardboard. Fragile items get extra layers, and boxes are labelled by room so unloading goes quickly.",
    ],
    checklist_title="Every House Shift Includes", checklist_sub="The standard service — add or remove whatever you need.",
    checklist=[
      "Door-to-door move with our own truck and crew",
      "Furniture dismantling and reassembly (beds, wardrobes, tables)",
      "Protective wrapping for sofas, mattresses, glass and TVs",
      "Careful loading, secure stacking and safe unloading",
      "Placement of furniture and boxes in the rooms you choose",
      "Optional packing service and packing materials",
      "Optional handyman setup at the new home (TV mounting, shelves)",
    ],
    paras2=[
      "We move homes within every city we serve — Abu Dhabi, Al Ain, Dubai, Sharjah, Ras Al Khaimah, Fujairah and Ruwais — and between any of them. Inter-emirate moves follow exactly the same process, just with more kilometres.",
      "Bookings are taken 7 days a week, and same-day or weekend moves are often possible depending on crew availability. Telling us the number of rooms, your floor and whether there is an elevator is all we need to size the crew and give you an accurate fixed price.",
      "Tell us about awkward items when you book — glass dining tables, large artworks, oversized wardrobes — and the crew arrives with the right protection and a plan for them. If something needs special handling, it is far easier to solve before moving day than during it.",
    ],
    faq=[
      ("How far in advance should I book my house move?",
       "As early as you can — month-ends and weekends are the busiest slots. [CONFIRM MINIMUM NOTICE PERIOD AND SAME-DAY AVAILABILITY.]"),
      ("Do you dismantle and reassemble furniture?",
       "Yes. Beds, wardrobes, dining tables and cots are dismantled before loading and reassembled in your new home. [CONFIRM WHETHER THIS IS INCLUDED IN THE PRICE OR BILLED AS AN ADD-ON.]"),
      ("Is my move insured?",
       "Every move is handled by trained crews with protective wrapping. [INSURANCE COVERAGE DETAILS — confirm with the owner what coverage applies before publishing.]"),
      ("How much does house shifting cost?",
       "It depends on the size of your home, the distance, the floor and access. You always get a fixed quote in writing before moving day."),
    ],
    faq_sub="Common questions about moving home with us.",
    related=[("Packing Services", "packing-services.html"), ("Villa &amp; Apartment Moves", "villa-moves.html"),
             ("Office Shifting", "office-shifting.html"), ("Movers in Dubai", "movers-dubai.html"),
             ("Movers in Sharjah", "movers-sharjah.html")],
  ),
  dict(
    file="villa-moves.html", kind="service", crumb="Villa & Apartment Moves",
    title="Villa &amp; Apartment Moves | Discount Movers &amp; Packers",
    desc="Villa and apartment movers across the UAE — high-rise or garden home, we dismantle, move and reassemble with care. Free fixed quote.",
    h1="Villa &amp; Apartment Moves in the UAE",
    eyebrow="Villas &amp; apartments", h2="High-rise or garden home — moved with the same care",
    img="about-team", img_alt="Discount Movers &amp; Packers moving crew at work", img_w=1600, img_h=900,
    paras1=[
      "Apartments and villas each come with their own moving challenges — service-elevator booking windows and long corridors on one hand, several floors of furniture and garden sets on the other. Our crews move both every day across the UAE.",
      "For high-rise apartments we work within your building's move-in and move-out rules, protect lifts and corridors where required, and carry everything from studios to large family flats. For villas we bring the crew size and truck capacity to clear the whole house in one trip where possible — including patio furniture, swing sets and shed contents.",
      "Packing suits both too: for apartments we pack tight and stack smart; for villas we bring wardrobe cartons so clothes travel on hangers, and label every box by room so even a five-bedroom unload stays in order — bedrooms first, kitchen next, garage last.",
    ],
    checklist_title="Every Villa or Apartment Move Can Include", checklist_sub="Tell us your home — we tailor the crew and truck to it.",
    checklist=[
      "Dismantling beds, wardrobes and cots before the move",
      "Reassembly and placement in the rooms you choose",
      "Protection for floors, corners and railings on request",
      "Garden, patio and outdoor furniture moved with care",
      "High-rise moves that respect your building's elevator rules",
      "Packing service and materials as an add-on",
    ],
    paras2=[
      "We serve all seven emirates and move between them daily — Dubai apartments to Sharjah villas, Abu Dhabi compounds to Al Ain garden homes. Whatever the combination, the quote is fixed before moving day and the crew stays the same from pick-up to placement.",
      "The easiest way to price a villa or apartment move is a quick WhatsApp message: number of bedrooms, floor, elevator yes/no and your target date. [CONFIRM TYPICAL MOVE DURATION FOR A VILLA AND FOR AN APARTMENT.]",
      "Moving with children or pets? Planning the day around nap times, school runs and vet appointments makes everything calmer — tell us your ideal window and we will build the schedule around it. [CONFIRM FLEXIBILITY OF TIME WINDOWS ON MOVE DAY.]",
    ],
    faq=[
      ("How long does a villa move take?",
       "It depends on the size of the villa and the access. Larger villas are staffed so the move finishes in one day wherever possible. [CONFIRM TYPICAL DURATIONS BY VILLA SIZE.]"),
      ("Can you move patio and garden furniture?",
       "Yes — outdoor sets, swing sets and shed contents are dismantled where needed and loaded with the rest of the move."),
      ("Do you protect floors and walls during the move?",
       "Corners, railings and high-traffic areas are protected on request — tell us about delicate flooring or fresh paint when you book."),
      ("Can you move on weekends?",
       "Weekend moves are available. [CONFIRM WEEKEND AVAILABILITY AND ANY WEEKEND PRICING DIFFERENCE.]"),
    ],
    faq_sub="Common questions about villa and apartment moves.",
    related=[("House Shifting", "house-shifting.html"), ("Packing Services", "packing-services.html"),
             ("Handyman Services", "handyman-services.html"), ("Movers in Abu Dhabi", "movers-abu-dhabi.html")],
  ),
  dict(
    file="office-shifting.html", kind="service", crumb="Office Shifting",
    title="Office Shifting in the UAE | Discount Movers &amp; Packers",
    desc="Office movers for the UAE — weekend and after-hours relocations, IT equipment packing and full setup at the new premises. Free quote.",
    h1="Office Shifting Services in the UAE",
    eyebrow="Office shifting", h2="Move over the weekend, open on Monday",
    img="service-office", img_alt="Office furniture and equipment being moved", img_w=1600, img_h=900,
    paras1=[
      "An office move succeeds or fails on planning. We relocate offices across the UAE with minimal disruption: most business moves happen over weekends or after hours so your team walks into a working office on Monday morning.",
      "Desks, chairs, cabinets, meeting-room furniture, IT equipment and document archives each get their own packing approach. Equipment is wrapped, boxed and labelled by desk or department, so set-up at the new premises is fast and nothing goes missing.",
      "Before the move we walk through the plan with you: what gets packed when, which crates go to which floor, and what must be working first thing Monday — usually workstations, then the meeting room, then storage. The plan is written into your quote, so the crew arrives already knowing it. Nothing is improvised on the night. [CONFIRM WHETHER CRATES CAN BE LEFT ON SITE FOR UNPACKING AFTER THE MOVE.]",
    ],
    checklist_title="Every Office Move Can Include", checklist_sub="Planned around your working hours, not the other way round.",
    checklist=[
      "Weekend or after-hours moving window",
      "IT equipment packed in anti-static wrapping and boxes",
      "Boxes and crates labelled by desk, room or department",
      "Document and archive box moving",
      "Furniture dismantling and reassembly",
      "Placement and basic set-up at the new office",
    ],
    paras2=[
      "We handle offices of all sizes across Abu Dhabi, Dubai, Sharjah and the northern emirates, and moves between them. Tell us your headcount, floor plan and target weekend, and we will come back with a fixed quote and a crew plan.",
      "If your new building requires move permits, service-lift bookings or NOCs, it is worth arranging these early with building management — we will work to whatever rules they set. [CONFIRM WHETHER A MOVE COORDINATOR IS ASSIGNED TO EACH OFFICE RELOCATION.]",
      "For growing teams, a phased move works well — one department or floor first, then the rest once the new space is proven. It adds a little planning but removes almost all of the risk. [CONFIRM WHETHER PHASED OFFICE MOVES ARE OFFERED AND HOW THEY ARE PRICED.]",
    ],
    faq=[
      ("Can you move our office over a weekend?",
       "Yes — weekend and after-hours moves are the norm for offices, so there is no lost working time. [CONFIRM WEEKEND TERMS AND NOTICE PERIOD.]"),
      ("How do you handle IT equipment?",
       "Computers, monitors and printers are wrapped individually, packed in boxes and labelled by desk or user. Servers and network racks should be shut down by your IT team first. [CONFIRM ANY ADDITIONAL IT HANDLING OFFERED.]"),
      ("How much notice do you need for an office move?",
       "Larger offices need more planning time than homes. [CONFIRM TYPICAL NOTICE PERIOD BY OFFICE SIZE.]"),
      ("Do you assign a move coordinator?",
       "[CONFIRM WHETHER A DEDICATED COORDINATOR IS ASSIGNED TO EACH OFFICE RELOCATION.]"),
    ],
    faq_sub="Common questions about moving offices.",
    related=[("House Shifting", "house-shifting.html"), ("Packing Services", "packing-services.html"),
             ("Movers in Dubai", "movers-dubai.html"), ("Movers in Abu Dhabi", "movers-abu-dhabi.html")],
  ),
  dict(
    file="packing-services.html", kind="service", crumb="Packing Services",
    title="Packing Services in the UAE | Discount Movers &amp; Packers",
    desc="Professional packing services across the UAE — full or partial packing, fragile-only packing and wardrobe cartons. Materials available.",
    h1="Professional Packing Services in the UAE",
    eyebrow="Packing services", h2="Packed room by room, labelled and ready for the truck",
    img="service-packing", img_alt="Movers wrapping household items for packing", img_w=1408, img_h=768,
    paras1=[
      "Good packing is the difference between a calm move and a stressful one. Our packing crews bring the boxes, bubble wrap, tape, stretch film and wardrobe cartons, and pack your home room by room — labelled, stacked and ready for the truck.",
      "Choose full packing for the whole home, partial packing for just kitchens, glassware or artwork, or fragile-only packing for the items that worry you most. Everything is wrapped and boxed to travel safely, whether it is going across the street or across the country.",
      "A typical packing day starts with the crew arriving with materials and a room plan: kitchens and glassware first (the most fragile), then electronics, then everyday items last so your home stays usable until the truck comes. Every box is labelled by room and fragility. [CONFIRM WHETHER A PACKING INVENTORY IS PROVIDED FOR LARGER HOMES.]",
    ],
    checklist_title="Our Packing Services Cover", checklist_sub="Book packing on its own, or add it to any move.",
    checklist=[
      "Full home packing — room by room, labelled by destination",
      "Partial packing — kitchens, glassware, artwork, electronics",
      "Fragile-only packing for high-value or sentimental items",
      "Wardrobe cartons so clothes stay on hangers",
      "Furniture wrapping with blankets and stretch film",
      "Packing materials delivered to your door — no minimum order",
    ],
    paras2=[
      "Packing can be booked on its own or added to any move. If you only need materials, we deliver boxes, bubble wrap, tape and wardrobe cartons to your door at discount prices. [CONFIRM WHETHER MATERIALS ARE INCLUDED IN A PACKING QUOTE OR BILLED SEPARATELY.]",
      "Boxes are labelled by room and contents, which makes both loading and unloading faster — and unpacking at the other end far less painful. For international shipments, ask us about export-grade wrapping. [CONFIRM IF EXPORT PACKING IS OFFERED.]",
      "Not sure how much packing you need? A quick call usually settles it — a common split is personal items and clothes packed by you, with kitchens, glassware and furniture wrapping handled by our crew.",
    ],
    faq=[
      ("What packing materials do you use?",
       "Double-walled boxes, bubble wrap, packing paper, stretch film, tape and wardrobe cartons — delivered with the crew."),
      ("Can you pack only my fragile items?",
       "Yes — fragile-only packing covers glassware, crockery, artwork, mirrors and electronics with extra wrapping."),
      ("Can I buy packing materials without a move?",
       "Yes. Boxes, bubble wrap, tape and wardrobe cartons can be delivered to your door — there is no minimum order."),
      ("Is packing included in my moving quote?",
       "[CONFIRM WHETHER PACKING IS INCLUDED IN THE STANDARD MOVE PRICE OR QUOTED AS AN ADD-ON.]"),
    ],
    faq_sub="Common questions about our packing services.",
    related=[("House Shifting", "house-shifting.html"), ("Villa &amp; Apartment Moves", "villa-moves.html"),
             ("Handyman Services", "handyman-services.html"), ("Movers in Sharjah", "movers-sharjah.html")],
  ),
  dict(
    file="handyman-services.html", kind="service", crumb="Handyman Services",
    title="Handyman Services in the UAE | Discount Movers &amp; Packers",
    desc="Handyman services across the UAE — furniture assembly, TV mounting, shelves, curtains and minor repairs. Book with or without a move.",
    h1="Handyman Services in the UAE",
    eyebrow="Handyman services", h2="Fix · Assemble · Install — one visit, all the small jobs",
    img="hero-handyman", img_alt="Handyman assembling furniture with tools", img_w=1376, img_h=768,
    paras1=[
      "The small jobs that make a new place feel like home — or an old one work again. Our handyman service covers furniture assembly, TV mounting, curtain rails, shelving, door handles, picture hanging and minor repairs across the UAE.",
      "Book a handyman on its own, or add one to your moving day so beds are rebuilt, TVs are on the wall and shelves are up before the crew leaves. One visit, all the small jobs done — with the right tools already on board.",
      "The most popular booking is the moving-day combo: the crew shifts your home while the handyman rebuilds beds, mounts the TV and fits curtain rails at the new place — so you sleep in your own bed the first night. Standalone visits follow the same simple process: describe the jobs, get a fixed price, pick a time. [CONFIRM COMBO PRICING FOR MOVING DAY PLUS HANDYMAN.]",
    ],
    checklist_title="Typical Handyman Jobs", checklist_sub="If it is on this list, one visit usually covers it.",
    checklist=[
      "Flat-pack furniture assembly — beds, wardrobes, desks, cabinets",
      "TV wall mounting and cable tidying",
      "Curtain rails, blinds and picture hanging",
      "Shelf and wall-unit installation",
      "Door handles, locks and minor adjustments",
      "Small repairs and touch-ups around the home or office",
    ],
    paras2=[
      "Our handymen arrive with drills, drivers, levels and the fixings needed for the job. [CONFIRM WHETHER PARTS AND FIXINGS ARE INCLUDED IN THE PRICE OR BILLED SEPARATELY.] For jobs that need a licensed specialist — gas work or major electrical work — we will tell you before booking rather than guess.",
      "Handyman work is charged by the job or by the visit — you will know which before we start. [CONFIRM HOW HANDYMAN WORK IS CHARGED — e.g. VISIT RATE OR PER-JOB PRICING, AND STARTING PRICE.]",
      "Handyman visits are available for homes, apartments and offices, on their own or alongside any of our moving services. If your job needs two pairs of hands — mounting a large TV or assembling a big wardrobe — say so when booking and we will send two.",
    ],
    faq=[
      ("What jobs can a handyman do?",
       "Furniture assembly, TV mounting, curtains, shelves, door handles, picture hanging and minor repairs — see the list above."),
      ("Can I book a handyman without a move?",
       "Yes — handyman visits are standalone services. [CONFIRM STANDALONE BOOKING TERMS AND MINIMUM CHARGE.]"),
      ("Do you bring tools and materials?",
       "Tools yes — drills, drivers, levels and standard fixings. Specialist parts are quoted before buying. [CONFIRM PARTS BILLING POLICY.]"),
      ("How is handyman work charged?",
       "[CONFIRM PRICING STRUCTURE — VISIT RATE OR PER-JOB, AND THE STARTING PRICE.]"),
    ],
    faq_sub="Common questions about our handyman services.",
    related=[("House Shifting", "house-shifting.html"), ("Packing Services", "packing-services.html"),
             ("Movers in Al Ain", "movers-al-ain.html"), ("Movers in Dubai", "movers-dubai.html")],
  ),
  # ---------------- CITY PAGES ----------------
  dict(
    file="movers-dubai.html", kind="city", crumb="Movers in Dubai",
    title="Movers in Dubai | Discount Movers &amp; Packers UAE",
    desc="Movers and packers in Dubai — apartments, villas and offices, plus moves between Dubai and any emirate. Free fixed quote on WhatsApp.",
    h1="Movers and Packers in Dubai",
    eyebrow="Dubai movers", h2="Apartment, villa and office moves across Dubai",
    img="hero-shifting", img_alt="Moving crew carrying furniture during an apartment move", img_w=1600, img_h=900,
    paras1=[
      "Moving in Dubai comes in every shape: a studio in a high-rise, a villa in a community, an office in a tower — or a family relocating between emirates. Discount Movers &amp; Packers covers all of them, with trained crews, our own trucks and fixed, all-in quotes.",
      "Apartment moves in Dubai often mean service elevators, booking windows and building rules. We work to your building's move-in and move-out requirements and arrive with everything wrapped and protected, so the move goes smoothly for you and for your neighbours.",
      "Dubai is also where most of our inter-emirate moves start or end — a studio to Sharjah, a villa to Abu Dhabi, an office from one tower to another. The same fixed-quote process covers all of them, with one crew from pick-up to placement. We price by what actually matters: volume, floors, distance and access.",
    ],
    checklist_title="Moving Services in Dubai", checklist_sub="Everything below is available anywhere in the emirate.",
    checklist=[
      "Apartment moves — studios to large family flats, high-rise or low-rise",
      "Villa moves including gardens and outdoor furniture",
      "Office relocations — weekends and after hours",
      "Packing services, materials delivery and handyman add-ons",
      "Moves between Dubai and any other emirate",
      "Fixed quotes agreed before moving day",
    ],
    paras2=[
      "Many Dubai buildings require a move permit or NOC from building management, and some require a refundable deposit for using the service lift — check with yours early. [CONFIRM WHETHER THE CREW HELPS ARRANGE PARKING OR PERMITS.] Once your date is set, we confirm the crew, truck and time window in writing.",
      "To get a quote fast, send the number of rooms, your floor, whether there is an elevator and your moving date on WhatsApp — you will get a fixed price back quickly, with no obligation.",
      "Dubai traffic shapes every move day. We plan pick-up and travel times around peak hours, and we confirm the arrival window in advance so you are not waiting blind. [CONFIRM HOW ARRIVAL WINDOWS ARE COMMUNICATED ON MOVE DAY.]",
    ],
    faq=[
      ("Do you move apartments in high-rise buildings?",
       "Yes — service-elevator rules and booking windows are part of daily life for our Dubai crews. Tell us your building's requirements when you book."),
      ("Do I need a moving permit from my building?",
       "Many Dubai buildings require a move-out or move-in permit or NOC, and some take a refundable deposit for lift protection. Check with your building management. [CONFIRM WHETHER THE COMPANY ASSISTS WITH THIS PROCESS.]"),
      ("How fast can I get a quote for a Dubai move?",
       "Send the number of rooms, floor, elevator and date on WhatsApp or by phone — quotes are fixed and sent back quickly."),
      ("Can you move me from Dubai to another emirate?",
       "Yes — inter-emirate moves to Abu Dhabi, Sharjah, Al Ain, RAK, Fujairah and Ruwais are handled end to end by the same crew."),
    ],
    faq_sub="Common questions about moving in Dubai.",
    related=[("House Shifting", "house-shifting.html"), ("Office Shifting", "office-shifting.html"),
             ("Villa &amp; Apartment Moves", "villa-moves.html"), ("Movers in Abu Dhabi", "movers-abu-dhabi.html"),
             ("Movers in Sharjah", "movers-sharjah.html")],
  ),
  dict(
    file="movers-abu-dhabi.html", kind="city", crumb="Movers in Abu Dhabi",
    title="Movers in Abu Dhabi | Discount Movers &amp; Packers UAE",
    desc="Movers and packers in Abu Dhabi — apartments, villas and offices, plus moves between Abu Dhabi and any emirate. Free fixed quote.",
    h1="Movers and Packers in Abu Dhabi",
    eyebrow="Abu Dhabi movers", h2="Apartments, villas and offices across the capital",
    img="about-team", img_alt="Discount Movers &amp; Packers moving crew at work", img_w=1600, img_h=900,
    paras1=[
      "From city apartments to island communities and family villas, Abu Dhabi homes vary widely — and so do their moves. Our crews handle apartments, villas and offices across the capital, plus relocations between Abu Dhabi and any other emirate.",
      "We arrive with our own truck, protective wrapping and a fixed price agreed in advance. Furniture is dismantled and reassembled, fragile items are wrapped and boxed, and everything is placed where you want it in the new home or office.",
      "The capital is big — island, mainland and surrounding communities — so travel time is planned into every quote rather than left to chance. Furniture deliveries and single-item moves are also common here: a sofa that will not fit in the car, gym equipment, a nursery set. Small loads are often combined with nearby jobs to keep them affordable, with the same care: wrapped, strapped and placed where you want it.",
    ],
    checklist_title="Moving Services in Abu Dhabi", checklist_sub="Everything below is available across the emirate.",
    checklist=[
      "Apartment and villa moves across the city",
      "Office relocations with minimal downtime",
      "Packing services and materials delivery",
      "Handyman add-ons for moving day",
      "Moves between Abu Dhabi, Al Ain and Dubai",
      "Fixed quotes agreed before moving day",
    ],
    paras2=[
      "Whether you are moving within Abu Dhabi or heading to Dubai, Sharjah or further afield, the process is the same: tell us the size of your home, your floor and elevator situation and your date, and we will send a fixed quote on WhatsApp.",
      "Villa communities often have their own move rules — gates, access times and permitted vehicle sizes — and we plan around them. [CONFIRM TYPICAL NOTICE PERIOD FOR ABU DHABI MOVES AND ANY VILLA COMMUNITY REQUIREMENTS THE CREW HANDLES.]",
      "Single-item deliveries, furniture deliveries and small loads are also part of our Abu Dhabi work, and can often be combined with other jobs to keep the price sensible. [CONFIRM WHETHER SMALL-LOAD OR SINGLE-ITEM MOVES ARE OFFERED.]",
    ],
    faq=[
      ("Do you move villas in Abu Dhabi?",
       "Yes — villa moves include dismantling and reassembly, garden and outdoor furniture, and a crew sized to finish in a day wherever possible."),
      ("How much notice do you need?",
       "[CONFIRM TYPICAL NOTICE PERIOD FOR ABU DHABI MOVES — AND WHETHER SAME-DAY MOVES ARE POSSIBLE.]"),
      ("Can you move me from Abu Dhabi to Dubai or another emirate?",
       "Yes — the same crew loads, drives and unloads, so nothing changes hands between pick-up and placement."),
      ("Is packing included in the price?",
       "[CONFIRM WHETHER PACKING IS INCLUDED IN THE STANDARD ABU DHABI QUOTE OR BILLED AS AN ADD-ON.]"),
    ],
    faq_sub="Common questions about moving in Abu Dhabi.",
    related=[("House Shifting", "house-shifting.html"), ("Villa &amp; Apartment Moves", "villa-moves.html"),
             ("Movers in Al Ain", "movers-al-ain.html"), ("Movers in Dubai", "movers-dubai.html")],
  ),
  dict(
    file="movers-sharjah.html", kind="city", crumb="Movers in Sharjah",
    title="Movers in Sharjah | Discount Movers &amp; Packers UAE",
    desc="Movers and packers in Sharjah — apartments, villas and offices, plus daily Sharjah–Dubai moves. Free fixed quote on WhatsApp.",
    h1="Movers and Packers in Sharjah",
    eyebrow="Sharjah movers", h2="Daily apartment, villa and Sharjah–Dubai moves",
    img="service-loading", img_alt="Movers loading boxes into a truck", img_w=1600, img_h=900,
    paras1=[
      "Sharjah is home — and workspace — to a huge share of the UAE, and a large part of our daily moves. We shift apartments, villas and offices across the emirate, and run regular Sharjah–Dubai moves for people chasing shorter commutes.",
      "Crews arrive with our own truck, wrapping and protection for your furniture, and a fixed price agreed before moving day. Flights of stairs, walk-up buildings and tight parking are routine for our teams — just tell us the situation and we will plan for it.",
      "Many Sharjah homes are walk-ups or towers with a single service lift — exactly the kind of detail that changes a quote, so we always ask about floors, parking and access before pricing, never after. The emirate's mix of older buildings and new towers is familiar ground for our crews, and moves heading out are loaded for the drive, not just the stairs. Single-item and small-load deliveries within Sharjah follow the same rules: fixed price first, careful hands always.",
    ],
    checklist_title="Moving Services in Sharjah", checklist_sub="Everything below is available across the emirate.",
    checklist=[
      "Apartment moves across Sharjah, including walk-up buildings",
      "Villa and family-home relocations",
      "Office moves — weekends and after hours",
      "Packing, materials and handyman add-ons",
      "Daily Sharjah to Dubai and inter-emirate moves",
      "Fixed quotes agreed before moving day",
    ],
    paras2=[
      "The most common Sharjah move is also the simplest to price: an apartment going to Dubai, or to another Sharjah building. Send the number of rooms, the floor and your date on WhatsApp, and we will reply with a fixed quote.",
      "If your building requires a move-out permit or service-lift booking, arrange it with building management early — we work to whatever rules they set. [CONFIRM WEEKEND AVAILABILITY AND ANY PRICE DIFFERENCE FOR SHARJAH MOVES.]",
      "Because so many of our customers move between Sharjah and Dubai, that route runs daily — which also means flexible pick-up times when your new building enforces a strict move-in window. [CONFIRM TIME-WINDOW FLEXIBILITY ON THE SHARJAH TO DUBAI ROUTE.]",
    ],
    faq=[
      ("Can you move me from Sharjah to Dubai?",
       "Yes — Sharjah to Dubai is one of our most common routes, handled end to end by the same crew."),
      ("Do you handle apartments without elevators?",
       "Yes — walk-up buildings and stairs are routine. Tell us the floor so the crew and quote are sized correctly."),
      ("Are weekend moves available in Sharjah?",
       "[CONFIRM WEEKEND AVAILABILITY AND ANY WEEKEND PRICING DIFFERENCE.]"),
      ("Can you deliver packing materials in Sharjah?",
       "Yes — boxes, bubble wrap, tape and wardrobe cartons can be delivered, with no minimum order."),
    ],
    faq_sub="Common questions about moving in Sharjah.",
    related=[("House Shifting", "house-shifting.html"), ("Packing Services", "packing-services.html"),
             ("Movers in Dubai", "movers-dubai.html"), ("Movers in Abu Dhabi", "movers-abu-dhabi.html")],
  ),
  dict(
    file="movers-al-ain.html", kind="city", crumb="Movers in Al Ain",
    title="Movers in Al Ain | Discount Movers &amp; Packers UAE",
    desc="Movers and packers in Al Ain — garden-city villas, apartments and offices, plus moves to Abu Dhabi or Dubai. Free fixed quote.",
    h1="Movers and Packers in Al Ain",
    eyebrow="Al Ain movers", h2="Garden-city villas, apartments and inter-city moves",
    img="truck", img_alt="Discount Movers &amp; Packers truck with company livery", img_w=1200, img_h=670,
    paras1=[
      "Al Ain's garden-city villas, family compounds and quiet apartment blocks each need a slightly different move. Our crews cover the whole city — and the roads to Abu Dhabi, Dubai and the other emirates when it is time for a bigger change.",
      "We bring our own truck, dismantle and reassemble furniture, wrap everything for the journey and place it where you want it at the other end. Moves out of Al Ain get the same fixed-price treatment as moves within the city.",
      "Al Ain is quieter and greener than the coastal cities, and its moves reflect that — more villas with gardens, more space between homes, and more long drives to the next emirate. Crews plan for all three: garden furniture on the manifest, easy truck access, and a route timed to arrive when you need them. The city's calm streets make moving day easier; the challenge is distance, and distance is just planning.",
    ],
    checklist_title="Moving Services in Al Ain", checklist_sub="Everything below is available across the city.",
    checklist=[
      "Villa moves including gardens and outdoor furniture",
      "Apartment moves across the city",
      "Packing services and materials delivery",
      "Handyman add-ons for moving day",
      "Moves between Al Ain, Abu Dhabi and Dubai",
      "Fixed quotes agreed before moving day",
    ],
    paras2=[
      "Because Al Ain sits between Abu Dhabi and Dubai, many of our moves here are inter-city — villas to the capital, apartments to Dubai. Distance changes the price, but never the care: the same crew loads, drives and unloads.",
      "Garden homes often mean outdoor furniture, sheds and swing sets — all of which can travel with the main move. [CONFIRM TYPICAL NOTICE PERIOD FOR AL AIN MOVES AND SAME-DAY AVAILABILITY.]",
      "Al Ain moves often start early, with the drive to Abu Dhabi or Dubai best done before the heat builds. If you need the truck and crew at the other end by a certain time, tell us and we will plan the whole day backwards from it.",
    ],
    faq=[
      ("Do you move villas with gardens in Al Ain?",
       "Yes — patio sets, swing sets and shed contents are dismantled where needed and moved with the main load."),
      ("Can you move me from Al Ain to Abu Dhabi or Dubai?",
       "Yes — inter-city moves are a regular part of our Al Ain work, handled end to end by one crew."),
      ("Do you deliver packing materials in Al Ain?",
       "Yes — boxes, bubble wrap, tape and wardrobe cartons can be delivered, with no minimum order."),
      ("How much notice do you need for an Al Ain move?",
       "[CONFIRM TYPICAL NOTICE PERIOD — AND WHETHER SAME-DAY MOVES ARE POSSIBLE.]"),
    ],
    faq_sub="Common questions about moving in Al Ain.",
    related=[("House Shifting", "house-shifting.html"), ("Villa &amp; Apartment Moves", "villa-moves.html"),
             ("Movers in Abu Dhabi", "movers-abu-dhabi.html")],
  ),
]

for p in PAGES:
    make_landing(p)

# ---------------- PRIVACY PAGE ----------------
privacy_body = """
  <section class="section">
    <div class="container">
      <div class="content-block" style="grid-template-columns:1fr;">
        <div class="reveal">
          <span class="eyebrow">Privacy</span>
          <h2>In short</h2>
          <p>We collect only what we need to quote and carry out your move. Details you type into our quote form are sent to our own business WhatsApp number and email address. We do not sell your data, and this website itself sets no advertising cookies.</p>

          <h2>What we collect</h2>
          <p>Through the quote forms on this site: your name, phone number, the areas you are moving from and to, the service you selected, and any message you write. When you contact us by phone, WhatsApp or email, we receive whatever you choose to send us.</p>

          <h2>How we use it</h2>
          <p>Your details are used to prepare a quote, answer your enquiry and schedule the work you book. Nothing else.</p>

          <h2>How your details travel</h2>
          <p>Submitting the quote form opens WhatsApp (or your email app) with your details pre-filled, addressed to our business number <strong>+971 50 509 1592</strong> / <strong>info@discountmovers.ae</strong>. WhatsApp is operated by a third party (WhatsApp / Meta) under its own privacy policy — if you prefer not to use it, call us instead.</p>

          <h2>Cookies and analytics</h2>
          <p>This website sets no cookies of its own. We have installed Google Tag Manager for anonymous usage measurement; depending on its configuration it may set analytics cookies. [CONFIRM ANALYTICS CONFIGURATION ONCE THE GTM CONTAINER IS SET UP — AND ADD A COOKIE NOTICE IF MARKETING COOKIES ARE EVER ENABLED.] There are no advertising pixels on this site.</p>

          <h2>Data retention</h2>
          <p>[CONFIRM RETENTION PERIOD — e.g. HOW LONG ENQUIRY AND BOOKING RECORDS ARE KEPT.]</p>

          <h2>Your rights</h2>
          <p>Under the UAE Personal Data Protection Law (Federal Decree-Law No. 45 of 2021), you may ask us to access, correct or delete the personal data we hold about you. Email <a href="mailto:info@discountmovers.ae">info@discountmovers.ae</a> and we will action your request.</p>

          <h2>Contact</h2>
          <p>Discount Movers &amp; Packers — [OFFICE ADDRESS]. Phone / WhatsApp: <a href="tel:+971505091592">0505091592</a>. Email: <a href="mailto:info@discountmovers.ae">info@discountmovers.ae</a>.</p>

          <h2>Changes to this policy</h2>
          <p>If this policy changes, we will update this page. Last updated: [DATE].</p>
        </div>
      </div>
    </div>
  </section>
"""
privacy_html = f"""<!DOCTYPE html>
<html lang="en">
<head>
{head_block("Privacy Policy | Discount Movers &amp; Packers", "How Discount Movers &amp; Packers collects, uses and protects your details — quote forms, WhatsApp and email, analytics and your rights under UAE PDPL.", "privacy.html", extra_jsonld=breadcrumb_schema([("Home", ""), ("Privacy Policy", "privacy.html")]))}
</head>
<body>
{GTM_NOSCRIPT}
{SKELETON}
  <a class="skip-link" href="#main">Skip to content</a>

{TOPBAR}

{HEADER}

{NAV_OVERLAY}

  <main id="main">

  <section class="page-hero">
    <div class="container">
      <h1>Privacy Policy</h1>
      <div class="breadcrumb"><a href="index.html">Home</a> / Privacy Policy</div>
    </div>
  </section>
{privacy_body}
  </main>

{FOOTER}

{FLOATS}

  <script src="assets/js/main.js?v=21"></script>
</body>
</html>
"""
with open(os.path.join(OUT, "privacy.html"), "w") as f:
    f.write(privacy_html)
print("privacy.html written")

# ---------------- 404 PAGE ----------------
body_404 = """
  <section class="section">
    <div class="container" style="text-align:center; max-width:640px;">
      <p class="eyebrow" style="text-align:center;">Error 404</p>
      <h2 style="font-size:clamp(26px,4vw,36px); color:var(--primary); text-transform:uppercase; letter-spacing:2px; margin-bottom:14px;">You took a wrong turn</h2>
      <p style="margin-bottom:30px;">The page you are looking for has moved or does not exist. Let's get you back on the road.</p>
      <div class="cta-actions">
        <a href="index.html" class="btn btn-navy">Back to Home</a>
        <a href="services.html" class="btn btn-outline-navy">Our Services</a>
        <a href="contact.html" class="btn btn-accent">Get a Quote</a>
      </div>
      <p style="margin-top:26px;">Or call us on <a href="tel:+971505091592" style="font-weight:600; color:var(--primary);">0505091592</a>.</p>
    </div>
  </section>
"""
html_404 = f"""<!DOCTYPE html>
<html lang="en">
<head>
{head_block("Page Not Found | Discount Movers &amp; Packers", "The page you are looking for has moved or does not exist.", "404.html", robots="noindex,nofollow")}
</head>
<body>
{GTM_NOSCRIPT}
{SKELETON}
  <a class="skip-link" href="#main">Skip to content</a>

{TOPBAR}

{HEADER}

{NAV_OVERLAY}

  <main id="main">

  <section class="page-hero">
    <div class="container">
      <h1>Page Not Found</h1>
      <div class="breadcrumb"><a href="index.html">Home</a> / 404</div>
    </div>
  </section>
{body_404}
  </main>

{FOOTER}

{FLOATS}

  <script src="assets/js/main.js?v=21"></script>
</body>
</html>
"""
def absolutize(html):
    """Root-absolute every internal URL. Static hosts (Vercel, GitHub Pages)
    serve 404.html at ANY path depth (/foo, /foo/bar/…), where relative
    assets/links would resolve against the wrong directory and the page
    would render unstyled. Only the 404 page needs this; every other page
    is always served at its true path."""
    html = html.replace('href="index.html"', 'href="/"')
    html = re.sub(r'(href|src)="assets/', r'\1="/assets/', html)
    html = re.sub(r'(href|src)="([a-z0-9-]+\.html)', r'\1="/\2', html)
    return html

with open(os.path.join(OUT, "404.html"), "w") as f:
    f.write(absolutize(html_404))
print("404.html written")
print("DONE")
