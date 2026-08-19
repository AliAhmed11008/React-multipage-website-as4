// React and React Router from CDN
const { useState } = React;
const { BrowserRouter, Routes, Route, NavLink, useParams, useNavigate, useLocation, Link } = ReactRouterDOM;

// ========== DATA ==========

const courses = [
  {
    id: 1,
    name: "Web Development",
    desc: "Learn HTML, CSS and build websites.",
    fullDesc: "This course teaches you how to make websites using HTML and CSS. You will build real projects.",
    duration: "12 Weeks",
    level: "Beginner",
    instructor: "Sarah Ahmed",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500&h=300&fit=crop",
    features: ["HTML & CSS", "Responsive Design", "Git Basics", "Live Project"],
  },
  {
    id: 2,
    name: "React JS",
    desc: "Build apps using React components and hooks.",
    fullDesc: "Learn React from scratch. Components, props, state, hooks and React Router.",
    duration: "10 Weeks",
    level: "Intermediate",
    instructor: "Ali Hassan",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500&h=300&fit=crop",
    features: ["Components", "useState & useEffect", "React Router", "API Calls"],
  },
  {
    id: 3,
    name: "JavaScript",
    desc: "Master JavaScript programming language.",
    fullDesc: "JavaScript is used everywhere on the web. Learn variables, functions, loops and DOM.",
    duration: "8 Weeks",
    level: "Beginner",
    instructor: "Fatima Khan",
    image: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=500&h=300&fit=crop",
    features: ["Variables & Functions", "DOM", "ES6", "Async JS"],
  },
  {
    id: 4,
    name: "UI/UX Design",
    desc: "Design beautiful user interfaces.",
    fullDesc: "Learn design basics, Figma tool and how to make good looking apps.",
    duration: "10 Weeks",
    level: "Beginner",
    instructor: "Zainab Malik",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&h=300&fit=crop",
    features: ["Figma", "Wireframes", "Colors & Fonts", "Portfolio"],
  },
  {
    id: 5,
    name: "Python",
    desc: "Start coding with Python language.",
    fullDesc: "Python is easy to learn. Good for beginners who want to start programming.",
    duration: "10 Weeks",
    level: "Beginner",
    instructor: "Usman Raza",
    image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=500&h=300&fit=crop",
    features: ["Python Basics", "Loops", "Functions", "Mini Projects"],
  },
  {
    id: 6,
    name: "Digital Marketing",
    desc: "Learn SEO, social media and online ads.",
    fullDesc: "Grow businesses online using SEO, Facebook, Instagram and Google Ads.",
    duration: "8 Weeks",
    level: "Beginner",
    instructor: "Ayesha Siddiqui",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop",
    features: ["SEO", "Social Media", "Google Ads", "Analytics"],
  },
];

const instructors = [
  {
    id: 1,
    name: "Sarah Ahmed",
    designation: "Web Developer",
    expertise: "HTML, CSS, JavaScript",
    experience: "8 Years",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop",
    bio: "Sarah has 8 years experience in web development. She loves teaching beginners.",
    email: "sarah@edupro.com",
  },
  {
    id: 2,
    name: "Ali Hassan",
    designation: "React Developer",
    expertise: "React, JavaScript, Node.js",
    experience: "6 Years",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop",
    bio: "Ali works with React daily and teaches students how to build real apps.",
    email: "ali@edupro.com",
  },
  {
    id: 3,
    name: "Fatima Khan",
    designation: "JS Instructor",
    expertise: "JavaScript, ES6",
    experience: "5 Years",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop",
    bio: "Fatima makes JavaScript easy to understand for new students.",
    email: "fatima@edupro.com",
  },
  {
    id: 4,
    name: "Zainab Malik",
    designation: "UI/UX Designer",
    expertise: "Figma, Design",
    experience: "7 Years",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop",
    bio: "Zainab designs apps and websites. She teaches design from zero.",
    email: "zainab@edupro.com",
  },
  {
    id: 5,
    name: "Usman Raza",
    designation: "Python Developer",
    expertise: "Python, Django",
    experience: "9 Years",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop",
    bio: "Usman teaches Python to beginners and helps them write their first programs.",
    email: "usman@edupro.com",
  },
  {
    id: 6,
    name: "Ayesha Siddiqui",
    designation: "Marketing Expert",
    expertise: "SEO, Social Media",
    experience: "6 Years",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop",
    bio: "Ayesha runs marketing campaigns and teaches digital marketing skills.",
    email: "ayesha@edupro.com",
  },
];

// ========== NAVBAR ==========

function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <h2 className="logo">EduPro Institute</h2>
      <ul className="nav-links">
        <li><NavLink to="/" end className={({ isActive }) => isActive ? "active" : ""}>Home</NavLink></li>
        <li><NavLink to="/about" className={({ isActive }) => isActive ? "active" : ""}>About</NavLink></li>
        <li><NavLink to="/courses" className={({ isActive }) => isActive ? "active" : ""}>Courses</NavLink></li>
        <li><NavLink to="/instructors" className={({ isActive }) => isActive ? "active" : ""}>Instructors</NavLink></li>
        <li><NavLink to="/contact" className={({ isActive }) => isActive ? "active" : ""}>Contact</NavLink></li>
      </ul>
      <p className="current-path">Page: {location.pathname}</p>
    </nav>
  );
}

// ========== FOOTER ==========

function Footer() {
  return (
    <footer className="footer">
      <p>&copy; 2026 EduPro Institute. All Rights Reserved.</p>
      <p>Email: info@edupro.com | Phone: +92 300 1234567</p>
    </footer>
  );
}

// ========== HOME PAGE ==========

function Home() {
  const featured = courses.slice(0, 3);

  return (
    <div>
      <section className="hero">
        <h1>Welcome to EduPro Institute</h1>
        <p>Learn Web Development, React, Python and more from expert teachers.</p>
        <Link to="/courses" className="btn">View Courses</Link>
      </section>

      <section className="section">
        <h2>About Our Institute</h2>
        <p>
          EduPro is a training institute where students learn practical skills for jobs in tech.
          We offer online and offline classes with hands-on projects.
        </p>
      </section>

      <section className="section bg-gray">
        <h2>Featured Courses</h2>
        <div className="card-grid">
          {featured.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Why Choose Us</h2>
        <ul className="why-list">
          <li>Expert Instructors</li>
          <li>Affordable Fees</li>
          <li>Hands-on Projects</li>
          <li>Certificate After Course</li>
        </ul>
      </section>

      <section className="cta">
        <h2>Ready to Join?</h2>
        <p>Start learning today and build your career.</p>
        <Link to="/contact" className="btn">Contact Us</Link>
      </section>
    </div>
  );
}

// ========== ABOUT PAGE ==========

function About() {
  return (
    <div className="section">
      <h1>About Us</h1>
      <h2>About the Institute</h2>
      <p>
        EduPro Institute started in 2015. We train students in programming, design and marketing.
        Our goal is to help students get jobs in the IT industry.
      </p>
      <h2>Mission & Vision</h2>
      <p><strong>Mission:</strong> Provide quality education to everyone.</p>
      <p><strong>Vision:</strong> Become the best training institute in Pakistan.</p>
      <h2>Why Students Choose Us</h2>
      <ul>
        <li>Good teachers with industry experience</li>
        <li>Small batch size</li>
        <li>Job support after course</li>
        <li>Updated course content</li>
      </ul>
      <h2>Our Statistics</h2>
      <div className="stats">
        <div className="stat-box"><h3>5000+</h3><p>Students</p></div>
        <div className="stat-box"><h3>25+</h3><p>Courses</p></div>
        <div className="stat-box"><h3>15+</h3><p>Instructors</p></div>
        <div className="stat-box"><h3>10+</h3><p>Years of Experience</p></div>
      </div>
    </div>
  );
}

// ========== COURSE CARD ==========

function CourseCard({ course }) {
  const navigate = useNavigate();

  return (
    <div className="card">
      <img src={course.image} alt={course.name} />
      <h3>{course.name}</h3>
      <p>{course.desc}</p>
      <p><strong>Duration:</strong> {course.duration}</p>
      <p><strong>Level:</strong> {course.level}</p>
      <button className="btn" onClick={() => navigate("/courses/" + course.id)}>
        View Details
      </button>
    </div>
  );
}

// ========== COURSES PAGE ==========

function CoursesPage() {
  return (
    <div className="section">
      <h1>Our Courses</h1>
      <p>Choose a course and start learning.</p>
      <div className="card-grid">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
}

// ========== COURSE DETAILS ==========

function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const course = courses.find((c) => c.id === Number(id));

  if (!course) {
    return (
      <div className="section">
        <h2>Course not found!</h2>
        <Link to="/courses">Go back to Courses</Link>
      </div>
    );
  }

  return (
    <div className="section">
      <Link to="/courses">← Back to Courses</Link>
      <h1>{course.name}</h1>
      <img src={course.image} alt={course.name} className="detail-img" />
      <p>{course.fullDesc}</p>
      <p><strong>Duration:</strong> {course.duration}</p>
      <p><strong>Level:</strong> {course.level}</p>
      <p><strong>Instructor:</strong> {course.instructor}</p>
      <h3>Course Features</h3>
      <ul>
        {course.features.map((f, i) => (
          <li key={i}>{f}</li>
        ))}
      </ul>
      <button className="btn" onClick={() => navigate("/contact")}>Enroll Now</button>
    </div>
  );
}

// ========== INSTRUCTOR CARD ==========

function InstructorCard({ instructor }) {
  const navigate = useNavigate();

  return (
    <div className="card">
      <img src={instructor.image} alt={instructor.name} className="round-img" />
      <h3>{instructor.name}</h3>
      <p><strong>Designation:</strong> {instructor.designation}</p>
      <p><strong>Expertise:</strong> {instructor.expertise}</p>
      <p><strong>Experience:</strong> {instructor.experience}</p>
      <button className="btn" onClick={() => navigate("/instructors/" + instructor.id)}>
        View Profile
      </button>
    </div>
  );
}

// ========== INSTRUCTORS PAGE ==========

function InstructorsPage() {
  return (
    <div className="section">
      <h1>Our Instructors</h1>
      <div className="card-grid">
        {instructors.map((inst) => (
          <InstructorCard key={inst.id} instructor={inst} />
        ))}
      </div>
    </div>
  );
}

// ========== INSTRUCTOR DETAILS ==========

function InstructorDetails() {
  const { id } = useParams();
  const instructor = instructors.find((i) => i.id === Number(id));

  if (!instructor) {
    return (
      <div className="section">
        <h2>Instructor not found!</h2>
        <Link to="/instructors">Go back to Instructors</Link>
      </div>
    );
  }

  return (
    <div className="section">
      <Link to="/instructors">← Back to Instructors</Link>
      <h1>{instructor.name}</h1>
      <img src={instructor.image} alt={instructor.name} className="detail-img round-img" />
      <p><strong>Designation:</strong> {instructor.designation}</p>
      <p><strong>Expertise:</strong> {instructor.expertise}</p>
      <p><strong>Experience:</strong> {instructor.experience}</p>
      <p><strong>Email:</strong> {instructor.email}</p>
      <p><strong>About:</strong> {instructor.bio}</p>
    </div>
  );
}

// ========== CONTACT PAGE ==========

function Contact() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
    setForm({ fullName: "", email: "", phone: "", subject: "", message: "" });
  }

  return (
    <div className="section">
      <h1>Contact Us</h1>
      {sent ? (
        <div className="success-msg">
          <h3>Thank you! Your message has been sent.</h3>
          <button className="btn" onClick={() => setSent(false)}>Send Another</button>
        </div>
      ) : (
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input type="text" name="fullName" value={form.fullName} onChange={handleChange} required />
          <label>Email</label>
          <input type="email" name="email" value={form.email} onChange={handleChange} required />
          <label>Phone</label>
          <input type="tel" name="phone" value={form.phone} onChange={handleChange} required />
          <label>Subject</label>
          <input type="text" name="subject" value={form.subject} onChange={handleChange} required />
          <label>Message</label>
          <textarea name="message" value={form.message} onChange={handleChange} rows="5" required></textarea>
          <button type="submit" className="btn">Submit</button>
        </form>
      )}
    </div>
  );
}

// ========== 404 PAGE ==========

function NotFound() {
  return (
    <div className="section not-found">
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>Sorry, this page does not exist.</p>
      <Link to="/" className="btn">Go to Home</Link>
    </div>
  );
}

// ========== MAIN APP ==========

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/courses/:id" element={<CourseDetails />} />
          <Route path="/instructors" element={<InstructorsPage />} />
          <Route path="/instructors/:id" element={<InstructorDetails />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

// Render App
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
