<h1 align="center">📝Daily Blog </h1>

<p align="center">
  A modern, responsive <strong>Blog Website</strong> built with <strong>Next.js</strong> and <strong>NextAuth.js</strong>, featuring full CRUD functionality and a clean, user-friendly UI.
</p>

---

<h2>🌟 Features</h2>

<ul>
  <li><strong>Landing Page</strong>
    <ul>
      <li>Sticky <strong>Navbar</strong> with logo, 4+ routes, login/register</li>
      <li>After login, dropdown shows user info, Add Product, Manage Products</li>
      <li>Hero section with headline, subtitle, CTA, optional background</li>
      <li>4 additional sections (features, items, testimonials, banner)</li>
      <li>Uniform cards with hover/focus states</li>
      <li>Footer with links, social icons, and copyright</li>
    </ul>
  </li>
  <li><strong>Login / Register</strong>
    <ul>
      <li>Social login (Google) and credentials form</li>
      <li>Redirects to <code>/</code> after login</li>
    </ul>
  </li>
  <li><strong>Item List Page</strong>
    <ul>
      <li>Page title and short description</li>
      <li>Search bar & optional category filter</li>
      <li>Grid of 6+ cards including image/icon, title, short description, price/meta, details button</li>
    </ul>
  </li>
  <li><strong>Item Details Page</strong>
    <ul>
      <li>Large image/banner</li>
      <li>Product title and full description</li>
      <li>Meta info (price/date/priority)</li>
      <li>Back button</li>
    </ul>
  </li>
  <li><strong>Protected Pages</strong>
    <ul>
      <li><strong>Add Product:</strong> Accessible only when logged in, form with title, short/full description, price, date, priority, optional image URL, submit button with confirmation</li>
      <li><strong>Manage Products:</strong> Table/grid listing with View/Delete actions</li>
    </ul>
  </li>
</ul>

<h2>💻 Technologies</h2>

<ul>
  <li>Frontend: <strong>Next.js (App Router)</strong></li>
  <li>Authentication: <strong>NextAuth.js</strong></li>
  <li>Backend: <strong>Express.js</strong></li>
  <li>Database: MongoDB (or your choice)</li>
  <li>Styling: Tailwind CSS (optional)</li>
</ul>

<h2>⚙️ Installation</h2>

<ol>
  <li><strong>Clone the repository</strong>
    <pre><code>git clone https://github.com/yourusername/blog-website.git
cd blog-website
    </code></pre>
  </li>
  <li><strong>Install dependencies</strong>
    <pre><code>npm install</code></pre>
  </li>
  <li><strong>Setup Environment Variables</strong>
    <pre><code># Create a .env file in the root directory
NEXT_PUBLIC_BACKEND_URL=http://localhost:3000
NEXTAUTH_SECRET=your_nextauth_secret
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GITHUB_ID=Oyour_github_client_id
GITHUB_SECRET=your_github_client_secret



    </code></pre>
  </li>
  <li><strong>Run the development server</strong>
    <pre><code>npm run dev</code></pre>
  </li>
  <li><strong>Open in browser</strong>
    <pre><code>http://localhost:3000</code></pre>
  </li>
</ol>

<h2>🔑 Usage</h2>

<p>
Register/Login via credentials or Google, navigate through the landing page, browse items/blogs, and add/manage products if logged in.
</p>

<h2>📂 Folder Structure</h2>

<pre>
/blog-website
├─ /app            # Next.js App Router pages
├─ /components     # React components
├─ /context        # Context for Blog/User
├─ /controllers    # Express controllers
├─ /models         # Mongoose models
├─ /routes         # Express routes
├─ /public         # Static assets
├─ /styles         # Tailwind/Custom CSS
├─ .env
</pre>

<h2>🚀 Deployment</h2>

<ul>
  <li>Frontend: Vercel (Next.js optimized)</li>
  <li>Backend: Vercel</li>
  <li>Configure environment variables on the platform</li>
</ul>

<h2>🤝 Contributing</h2>

<ol>
  <li>Fork the project</li>
  <li>Create a feature branch (<code>git checkout -b feature/feature-name</code>)</li>
  <li>Commit your changes (<code>git commit -m 'Add new feature'</code>)</li>
  <li>Push to the branch (<code>git push origin feature/feature-name</code>)</li>
  <li>Open a pull request</li>
</ol>

<h2>📜Developed By</h2>

<p> <strong>Biplob Sordar</strong></p>
