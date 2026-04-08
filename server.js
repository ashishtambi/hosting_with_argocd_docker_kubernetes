const express = require("express");
const path = require("path");
const fs = require("fs/promises");
const helmet = require("helmet");
const morgan = require("morgan");

const { services, pricingPlans, testimonials, faqs } = require("./data/siteData");

const app = express();
const port = Number(process.env.PORT) || 3000;

const company = {
  name: "We-ho-st",
  email: "hello@weho.st",
  phone: "+91 98765 43210",
  address: "2nd Floor, HSR Layout, Bengaluru, Karnataka 560102, India"
};

const allowedServiceTypes = [
  "Shared Hosting",
  "VPS Hosting",
  "Dedicated Servers",
  "Cloud Hosting",
  "DevOps & Infrastructure Management",
  "Website Deployment & Optimization",
  "Server Setup & Maintenance"
];

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
        fontSrc: ["'self'", "https://fonts.gstatic.com", "data:"],
        imgSrc: ["'self'", "data:", "https:"],
        scriptSrc: ["'self'"],
        frameSrc: ["'self'", "https://www.google.com", "https://maps.google.com"]
      }
    },
    crossOriginEmbedderPolicy: false
  })
);

app.use(express.urlencoded({ extended: false, limit: "50kb" }));
app.use(express.json({ limit: "50kb" }));
app.use(morgan("tiny"));
app.use(express.static(path.join(__dirname, "public"), { maxAge: "1d" }));

app.locals.company = company;
app.locals.currentYear = new Date().getFullYear();

function sanitizeText(value, maxLength) {
  if (typeof value !== "string") {
    return "";
  }

  return value
    .replace(/[<>`]/g, "")
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLength);
}

function isValidEmail(email) {
  return /^[\w.%+-]+@[\w.-]+\.[A-Za-z]{2,}$/.test(email);
}

function isValidPhone(phone) {
  return /^(\+91[- ]?)?[6-9]\d{9}$/.test(phone.replace(/\s+/g, ""));
}

function buildStars(rating) {
  return "★".repeat(rating) + "☆".repeat(Math.max(0, 5 - rating));
}

async function appendSubmission(filePath, fields) {
  const lines = [
    "------------------------------------------------------------",
    `Submitted At: ${new Date().toISOString()}`,
    ...Object.entries(fields).map(([key, value]) => `${key}: ${value}`),
    ""
  ];

  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.appendFile(filePath, lines.join("\n"), "utf8");
}

function renderPage(res, page, title, metaDescription, extra = {}, statusCode = 200) {
  res.status(statusCode).render(`pages/${page}`, {
    title,
    metaDescription,
    services,
    pricingPlans,
    testimonials,
    faqs,
    buildStars,
    allowedServiceTypes,
    ...extra
  });
}

app.get("/", (req, res) => {
  renderPage(
    res,
    "home",
    "Fast, Secure & Affordable Hosting for India | We-ho-st",
    "Affordable web hosting, cloud management, and DevOps services in India for startups, SMEs, and enterprises.",
    {
      currentPath: "/",
      topTestimonials: testimonials.slice(0, 3),
      homeServices: services.slice(0, 5)
    }
  );
});

app.get("/services", (req, res) => {
  renderPage(
    res,
    "services",
    "Hosting & Infrastructure Services | We-ho-st",
    "Explore shared hosting, VPS, dedicated servers, cloud operations, and managed DevOps solutions in India.",
    { currentPath: "/services" }
  );
});

app.get("/pricing", (req, res) => {
  renderPage(
    res,
    "pricing",
    "Hosting Pricing in INR | We-ho-st",
    "Transparent monthly and yearly INR pricing plans with clear feature comparisons and support tiers.",
    { currentPath: "/pricing" }
  );
});

app.get("/about", (req, res) => {
  renderPage(
    res,
    "about",
    "About We-ho-st | India-based Hosting Experts",
    "Meet our India-based hosting and cloud infrastructure team focused on reliability, speed, and affordability.",
    { currentPath: "/about" }
  );
});

app.get("/testimonials", (req, res) => {
  renderPage(
    res,
    "testimonials",
    "Customer Testimonials | We-ho-st",
    "Read what Indian businesses say about our hosting speed, uptime, support, and infrastructure management quality.",
    { currentPath: "/testimonials" }
  );
});

app.get("/contact", (req, res) => {
  renderPage(
    res,
    "contact",
    "Contact We-ho-st | 24/7 Support",
    "Get in touch with our India-based support team for hosting, migration, cloud setup, and DevOps assistance.",
    {
      currentPath: "/contact",
      formData: {},
      errors: [],
      successMessage: ""
    }
  );
});

app.post("/contact", async (req, res) => {
  const formData = {
    name: sanitizeText(req.body.name, 80),
    email: sanitizeText(req.body.email, 120),
    phone: sanitizeText(req.body.phone, 25),
    message: sanitizeText(req.body.message, 2000)
  };

  const errors = [];
  if (formData.name.length < 2) {
    errors.push("Please enter a valid name.");
  }
  if (!isValidEmail(formData.email)) {
    errors.push("Please enter a valid email address.");
  }
  if (!isValidPhone(formData.phone)) {
    errors.push("Please enter a valid Indian phone number.");
  }
  if (formData.message.length < 10) {
    errors.push("Please share a message with at least 10 characters.");
  }

  if (errors.length > 0) {
    return renderPage(
      res,
      "contact",
      "Contact We-ho-st | 24/7 Support",
      "Get in touch with our India-based support team for hosting, migration, cloud setup, and DevOps assistance.",
      {
        currentPath: "/contact",
        formData,
        errors,
        successMessage: ""
      },
      400
    );
  }

  try {
    await appendSubmission(path.join(__dirname, "data", "contacts", "contacts.txt"), {
      Name: formData.name,
      Email: formData.email,
      Phone: formData.phone,
      Message: formData.message
    });

    return renderPage(
      res,
      "contact",
      "Contact We-ho-st | 24/7 Support",
      "Get in touch with our India-based support team for hosting, migration, cloud setup, and DevOps assistance.",
      {
        currentPath: "/contact",
        formData: {},
        errors: [],
        successMessage: "Thanks! Our support team will reach out shortly."
      }
    );
  } catch (error) {
    return renderPage(
      res,
      "contact",
      "Contact We-ho-st | 24/7 Support",
      "Get in touch with our India-based support team for hosting, migration, cloud setup, and DevOps assistance.",
      {
        currentPath: "/contact",
        formData,
        errors: ["Unable to submit right now. Please try again shortly."],
        successMessage: ""
      },
      500
    );
  }
});

app.get("/get-quote", (req, res) => {
  renderPage(
    res,
    "quote",
    "Get a Hosting Quote | We-ho-st",
    "Request a custom quote for hosting, cloud management, DevOps, and server maintenance tailored for your business.",
    {
      currentPath: "/get-quote",
      formData: {},
      errors: [],
      successMessage: ""
    }
  );
});

app.post("/get-quote", async (req, res) => {
  const formData = {
    name: sanitizeText(req.body.name, 80),
    email: sanitizeText(req.body.email, 120),
    phone: sanitizeText(req.body.phone, 25),
    companyName: sanitizeText(req.body.companyName, 120),
    serviceType: sanitizeText(req.body.serviceType, 80),
    projectDetails: sanitizeText(req.body.projectDetails, 4000)
  };

  const errors = [];
  if (formData.name.length < 2) {
    errors.push("Please enter a valid name.");
  }
  if (!isValidEmail(formData.email)) {
    errors.push("Please enter a valid email address.");
  }
  if (!isValidPhone(formData.phone)) {
    errors.push("Please enter a valid Indian phone number.");
  }
  if (formData.companyName.length < 2) {
    errors.push("Please enter your company name.");
  }
  if (!allowedServiceTypes.includes(formData.serviceType)) {
    errors.push("Please choose a valid service type.");
  }
  if (formData.projectDetails.length < 20) {
    errors.push("Please share project details with at least 20 characters.");
  }

  if (errors.length > 0) {
    return renderPage(
      res,
      "quote",
      "Get a Hosting Quote | We-ho-st",
      "Request a custom quote for hosting, cloud management, DevOps, and server maintenance tailored for your business.",
      {
        currentPath: "/get-quote",
        formData,
        errors,
        successMessage: ""
      },
      400
    );
  }

  try {
    await appendSubmission(path.join(__dirname, "data", "quotes", "quotes.txt"), {
      Name: formData.name,
      Email: formData.email,
      Phone: formData.phone,
      Company: formData.companyName,
      Service: formData.serviceType,
      "Project Details": formData.projectDetails
    });

    return renderPage(
      res,
      "quote",
      "Get a Hosting Quote | We-ho-st",
      "Request a custom quote for hosting, cloud management, DevOps, and server maintenance tailored for your business.",
      {
        currentPath: "/get-quote",
        formData: {},
        errors: [],
        successMessage: "Quote request submitted. Our team will contact you within 2 business hours."
      }
    );
  } catch (error) {
    return renderPage(
      res,
      "quote",
      "Get a Hosting Quote | We-ho-st",
      "Request a custom quote for hosting, cloud management, DevOps, and server maintenance tailored for your business.",
      {
        currentPath: "/get-quote",
        formData,
        errors: ["Unable to submit quote right now. Please try again shortly."],
        successMessage: ""
      },
      500
    );
  }
});

app.get("/health", (req, res) => {
  res.status(200).json({ ok: true, timestamp: new Date().toISOString() });
});

app.use((req, res) => {
  renderPage(
    res,
    "404",
    "Page Not Found | We-ho-st",
    "The page you requested was not found.",
    { currentPath: "" },
    404
  );
});

app.listen(port, () => {
  // Keep startup logging minimal for container and VM deployments.
  console.log(`We-ho-st running on http://localhost:${port}`);
});
