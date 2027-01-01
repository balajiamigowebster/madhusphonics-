import express from "express";
import cors from "cors";
import helmet from "helmet";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import {
  academyInfo,
  programs,
  handwritingSamples,
  galleryItems,
  videos,
  initialTestimonials,
} from "./data/academyData.js";
import { blogPosts } from "./data/blogsData.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5050;
const SITE_URL = process.env.SITE_URL || "https://madhusphonics.com";

const STORE_PATH = path.join(__dirname, "data", "store.json");

function readStore() {
  try {
    if (!fs.existsSync(STORE_PATH)) {
      const initial = { inquiries: [], customTestimonials: [] };
      fs.writeFileSync(STORE_PATH, JSON.stringify(initial, null, 2), "utf-8");
      return initial;
    }
    return JSON.parse(fs.readFileSync(STORE_PATH, "utf-8"));
  } catch (err) {
    console.error("Failed to read store:", err);
    return { inquiries: [], customTestimonials: [] };
  }
}

function writeStore(data) {
  fs.writeFileSync(STORE_PATH, JSON.stringify(data, null, 2), "utf-8");
}

function escapeAttr(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function buildLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "LocalBusiness"],
    name: academyInfo.name,
    alternateName: "Madhu's Phonics Chennai",
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo.png`,
    image: `${SITE_URL}/images/hero-main.jpeg`,
    description: academyInfo.heroSubheadline,
    foundingDate: "2012",
    telephone: "+91-9884178494",
    email: academyInfo.email,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "5/1073, 1st Main Rd, adjacent to Sri Sarvasithi Vinayagar Temple, S. Kolathur, Maxworth Nagar, Kovilambakkam",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      postalCode: "600129",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 12.9442,
      longitude: 80.1869,
    },
    areaServed: [
      "Kovilambakkam",
      "Medavakkam",
      "Madipakkam",
      "Pallikaranai",
      "S. Kolathur",
      "Nanmangalam",
      "Chennai",
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: "159",
      bestRating: "5",
      worstRating: "1",
    },
    sameAs: [
      academyInfo.socials.facebook,
      academyInfo.socials.instagram,
      academyInfo.socials.youtube,
    ],
  };
}

function buildBlogSchemas(post) {
  const canonical = `${SITE_URL}/blog/${post.slug}`;
  const blogPosting = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonical,
    },
    headline: post.title,
    description: post.metaDescription,
    image: `${SITE_URL}${post.image}`,
    datePublished: post.date,
    dateModified: post.modified,
    keywords: post.keywords.join(", "),
    author: {
      "@type": "Organization",
      name: academyInfo.name,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: academyInfo.name,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/logo.png`,
      },
    },
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Blogs", item: `${SITE_URL}/#blogs` },
      { "@type": "ListItem", position: 3, name: post.title, item: canonical },
    ],
  };

  const faqSchema =
    post.faqs && post.faqs.length
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: f.a,
            },
          })),
        }
      : null;

  return [buildLocalBusinessSchema(), blogPosting, breadcrumb, faqSchema].filter(Boolean);
}

app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false,
    referrerPolicy: { policy: "strict-origin-when-cross-origin" },
  })
);
app.use(cors());
app.use(express.json({ limit: "1mb" }));

// Dynamic robots.txt for Googlebot
app.get("/robots.txt", (_req, res) => {
  res.type("text/plain");
  res.send(
    `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
  );
});

// Dynamic XML Sitemap (homepage + all 13 local-SEO blog posts)
app.get("/sitemap.xml", (_req, res) => {
  const today = new Date().toISOString().slice(0, 10);
  const urls = [
    { loc: `${SITE_URL}/`, lastmod: today, changefreq: "weekly", priority: "1.0" },
    ...blogPosts.map((post) => ({
      loc: `${SITE_URL}/blog/${post.slug}`,
      lastmod: post.modified || today,
      changefreq: "monthly",
      priority: "0.9",
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>`;

  res.type("application/xml");
  res.send(xml);
});

// Legacy WordPress blog listing URL 301 redirect (preserves SEO link equity)
app.get(["/blog-school-v1", "/blog-school-v1/"], (_req, res) => {
  res.redirect(301, "/#blogs");
});

// Health check
app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    academy: academyInfo.name,
    blogsCount: blogPosts.length,
    timestamp: new Date().toISOString(),
  });
});

// Full site content bootstrap
app.get("/api/content", (_req, res) => {
  const store = readStore();
  res.json({
    academyInfo,
    programs,
    handwritingSamples,
    galleryItems,
    videos,
    blogs: blogPosts,
    testimonials: [...store.customTestimonials, ...initialTestimonials],
  });
});

// Blogs API
app.get("/api/blogs", (req, res) => {
  const { category, area } = req.query;
  let result = blogPosts;
  if (category && category !== "All") {
    result = result.filter(
      (b) => b.category.toLowerCase() === String(category).toLowerCase()
    );
  }
  if (area && area !== "All") {
    result = result.filter(
      (b) => b.area.toLowerCase() === String(area).toLowerCase()
    );
  }
  res.json(result);
});

app.get("/api/blogs/:slug", (req, res) => {
  const found = blogPosts.find((b) => b.slug === req.params.slug);
  if (!found) return res.status(404).json({ error: "Blog post not found" });
  res.json(found);
});

// Programs endpoint
app.get("/api/programs", (req, res) => {
  const { category } = req.query;
  if (category && category !== "All") {
    return res.json(
      programs.filter((p) => p.category.toLowerCase() === String(category).toLowerCase())
    );
  }
  res.json(programs);
});

// Gallery endpoint
app.get("/api/gallery", (req, res) => {
  const { category } = req.query;
  if (category && category !== "All") {
    return res.json(
      galleryItems.filter((g) => g.category.toLowerCase() === String(category).toLowerCase())
    );
  }
  res.json(galleryItems);
});

// Testimonials GET & POST
app.get("/api/testimonials", (_req, res) => {
  const store = readStore();
  res.json([...store.customTestimonials, ...initialTestimonials]);
});

app.post("/api/testimonials", (req, res) => {
  const { name, role, rating, text } = req.body || {};
  if (!name || !text || String(name).trim().length < 2 || String(text).trim().length < 10) {
    return res.status(400).json({
      error: "Please provide your name and a review of at least 10 characters.",
    });
  }

  const parsedRating = Math.min(5, Math.max(1, Number(rating) || 5));
  const newReview = {
    id: `custom-${Date.now()}`,
    name: String(name).trim().slice(0, 80),
    role: String(role || "Parent").trim().slice(0, 80),
    rating: parsedRating,
    avatar: "/images/logo.png",
    date: "Just now",
    text: String(text).trim().slice(0, 1000),
  };

  const store = readStore();
  store.customTestimonials.unshift(newReview);
  writeStore(store);

  res.status(201).json({
    message: "Thank you for sharing your review!",
    testimonial: newReview,
  });
});

// Inquiries / Free Assessment Booking
app.get("/api/inquiries", (_req, res) => {
  const store = readStore();
  res.json({ count: store.inquiries.length, inquiries: store.inquiries });
});

app.post("/api/inquiries", (req, res) => {
  const { parentName, childName, childAge, phone, email, program, mode, message } =
    req.body || {};

  if (!parentName || String(parentName).trim().length < 2) {
    return res.status(400).json({ error: "Please enter parent / guardian name." });
  }
  if (!phone && !email) {
    return res.status(400).json({ error: "Please provide a phone number or email address." });
  }

  const bookingId = `MP-${Date.now().toString().slice(-6)}`;
  const entry = {
    bookingId,
    parentName: String(parentName).trim().slice(0, 100),
    childName: String(childName || "").trim().slice(0, 100),
    childAge: String(childAge || "").trim().slice(0, 30),
    phone: String(phone || "").trim().slice(0, 30),
    email: String(email || "").trim().slice(0, 120),
    program: String(program || "English Phonics Mastery").trim().slice(0, 100),
    mode: String(mode || "Offline (Chennai)").trim().slice(0, 60),
    message: String(message || "").trim().slice(0, 1200),
    createdAt: new Date().toISOString(),
  };

  const store = readStore();
  store.inquiries.unshift(entry);
  writeStore(store);

  res.status(201).json({
    message:
      "Thank you! Your enquiry has been received. Madhu Mam's team will reach out shortly.",
    bookingId,
    inquiry: entry,
  });
});

// Serve built React frontend with Server-Side Dynamic SEO Meta + JSON-LD Injection
const clientDistPath = path.join(__dirname, "..", "client", "dist");
if (fs.existsSync(clientDistPath)) {
  app.use(
    express.static(clientDistPath, {
      index: false,
      setHeaders: (res, filePath) => {
        if (filePath.endsWith(".html")) {
          res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
        }
      },
    })
  );

  app.get("*", (req, res) => {
    const indexPath = path.join(clientDistPath, "index.html");
    let htmlDoc = fs.readFileSync(indexPath, "utf-8");

    const cleanPath = req.path.replace(/^\/+|\/+$/g, "");
    const candidateSlug = cleanPath.startsWith("blog/")
      ? cleanPath.slice(5)
      : cleanPath;
    const matchedPost = blogPosts.find((b) => b.slug === candidateSlug);

    let title = "Best Phonics & Handwriting Class in Chennai | Madhu's Phonics (Est. 2012)";
    let description =
      "Chennai's No.1 result-oriented Phonics & Handwriting Academy (5.0★ Google rated). Strictly NO GROUP CLASSES (3–4 kids), 200+ techniques, English & Tamil Phonics, Handwriting & Grammar in Kovilambakkam, Medavakkam, Madipakkam & Pallikaranai.";
    let canonical = `${SITE_URL}/`;
    let ogImage = `${SITE_URL}/images/hero-main.jpeg`;
    let ogType = "website";
    let keywords =
      "best phonics class in chennai, phonics classes near kovilambakkam, handwriting classes in chennai, phonics classes in medavakkam, phonics classes in madipakkam, phonics classes in pallikaranai, tamil phonics chennai, grammar classes chennai";
    let schemas = [buildLocalBusinessSchema()];
    let noscriptHtml = "";

    if (matchedPost) {
      title = matchedPost.metaTitle;
      description = matchedPost.metaDescription;
      canonical = `${SITE_URL}/blog/${matchedPost.slug}`;
      ogImage = `${SITE_URL}${matchedPost.image}`;
      ogType = "article";
      keywords = matchedPost.keywords.join(", ");
      schemas = buildBlogSchemas(matchedPost);
      noscriptHtml = `<noscript><article><h1>${escapeAttr(matchedPost.title)}</h1>${matchedPost.contentHtml}</article></noscript>`;
    } else {
      const linksHtml = blogPosts
        .map((b) => `<li><a href="/blog/${b.slug}">${escapeAttr(b.title)}</a></li>`)
        .join("");
      noscriptHtml = `<noscript><main><h1>${escapeAttr(academyInfo.name)}</h1><p>${escapeAttr(academyInfo.heroSubheadline)}</p><ul>${linksHtml}</ul></main></noscript>`;
    }

    const seoHeadTags = `
    <link rel="canonical" href="${escapeAttr(canonical)}" />
    <meta name="keywords" content="${escapeAttr(keywords)}" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
    <meta property="og:site_name" content="Madhu's Phonics &amp; Handwriting" />
    <meta property="og:type" content="${ogType}" />
    <meta property="og:title" content="${escapeAttr(title)}" />
    <meta property="og:description" content="${escapeAttr(description)}" />
    <meta property="og:url" content="${escapeAttr(canonical)}" />
    <meta property="og:image" content="${escapeAttr(ogImage)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeAttr(title)}" />
    <meta name="twitter:description" content="${escapeAttr(description)}" />
    <meta name="twitter:image" content="${escapeAttr(ogImage)}" />
    ${schemas
      .map(
        (s) =>
          `<script type="application/ld+json">${JSON.stringify(s)}</script>`
      )
      .join("\n    ")}`;

    htmlDoc = htmlDoc.replace(/<title>.*?<\/title>/s, `<title>${escapeAttr(title)}</title>`);
    htmlDoc = htmlDoc.replace(
      /<meta\s+name="description"[^>]*>/s,
      `<meta name="description" content="${escapeAttr(description)}" />`
    );
    htmlDoc = htmlDoc.replace("</head>", `${seoHeadTags}\n  </head>`);
    htmlDoc = htmlDoc.replace("</body>", `${noscriptHtml}\n  </body>`);

    res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
    res.send(htmlDoc);
  });
}

app.listen(PORT, () => {
  console.log(`Madhu's Phonics API server running on http://localhost:${PORT}`);
});
