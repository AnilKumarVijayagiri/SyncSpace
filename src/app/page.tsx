// app/page.tsx
"use client";
import { useState } from "react";

export default function HomePage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === "anilkumar" && password === "Ak114#") {
      setIsLoggedIn(true);
      setError("");
    } else {
      setError("Invalid username or password!");
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="flex items-center justify-center h-screen bg-beige">
        <div className="bg-white shadow-lg p-8 rounded-lg w-96">
          <h1 className="text-2xl font-bold mb-4 text-center">SyncSpace</h1>
          <form onSubmit={handleLogin}>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="border w-full p-2 mb-4 rounded"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border w-full p-2 mb-4 rounded"
            />
            {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-800 text-white w-full py-2 rounded"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Full site after login
  return (
    <div className="min-h-screen bg-beige">
      
      <main className="bg-gray-50 min-h-screen flex flex-col">
        {/* Header */}
      <header className="bg-black shadow-sm">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-white">SyncSpace</h1>
          <nav className="space-x-6">
            <a href="#" onClick={(e)=>{e.preventDefault(); window.location.reload();}} className="text-white hover:text-blue-600">Home</a>
            <a href="/about" className="text-white hover:text-blue-600">About</a>
            <a href="#features" className="text-white hover:text-blue-600">Features</a>
            <a href="#pricing" className="text-white hover:text-blue-600">Pricing</a>
            <a href="#contact" className="text-white hover:text-blue-600">Contact</a>
            <button
          onClick={() => {setIsLoggedIn(false); 
            window.location.href = "/logout"; }}
          className="bg-red-500 hover:bg-red-700 px-3 py-1 rounded"
        >
          Logout
        </button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-20 bg-gradient-to-r from-orange-500 to-blue-600 text-white">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
          The Smarter Way to Manage Your Clients
        </h2>
        <p className="max-w-2xl mb-6">
          SyncSpace is your all-in-one client portal & CRM designed to help small businesses
          manage leads, projects, and communication effortlessly.
        </p>
        <div className="space-x-4">
          <a href="#pricing" className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200">
            Get Started
          </a>
          <a href="#features" className="bg-blue-800 px-6 py-3 rounded-lg font-semibold hover:bg-blue-900">
            Learn More
          </a>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 container mx-auto px-6">
        <h3 className="text-3xl font-bold text-center mb-12">Powerful Features</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-gradient-to-r from-pink-500 to-purple-600 p-6 rounded-lg shadow-md text-center">
            <h4 className="text-xl font-bold mb-2 text-white-600">Client Dashboard</h4>
            <p>Centralized space for clients to access updates, invoices, and files securely.</p>
          </div>
          <div className="bg-gradient-to-r from-yellow-500 to-black-600 p-6 rounded-lg shadow-md text-center">
            <h4 className="text-xl font-bold mb-2 text-blue-600">Lead Management</h4>
            <p>Track potential customers, follow up, and close deals with ease.</p>
          </div>
          <div className="bg-gradient-to-r from-blue-500 to-green-600 p-6 rounded-lg shadow-md text-center">
            <h4 className="text-xl font-bold mb-2 text-black-600">Automated Reminders</h4>
            <p>Stay on top of meetings, deadlines, and payments with smart notifications.</p>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="bg-gray-100 py-20">
        <div className="container mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold mb-12">Simple Pricing</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h4 className="text-xl font-bold mb-4">Starter</h4>
              <p className="text-4xl font-extrabold mb-4">$9<span className="text-lg">/mo</span></p>
              <ul className="mb-6 space-y-2">
                <li>Up to 5 Clients</li>
                <li>Email Support</li>
                <li>Basic CRM Tools</li>
              </ul>
              <a href="#" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
                Choose Plan
              </a>
            </div>

            <div className="bg-orange-400 text-white p-8 rounded-lg shadow-md transform scale-105">
              <h4 className="text-xl font-bold mb-4">Pro</h4>
              <p className="text-4xl font-extrabold mb-4">$29<span className="text-lg">/mo</span></p>
              <ul className="mb-6 space-y-2">
                <li>Up to 50 Clients</li>
                <li>Priority Support</li>
                <li>Advanced CRM Features</li>
              </ul>
              <a href="#" className="bg-white text-blue-600 px-6 py-2 rounded-lg hover:bg-gray-200">
                Choose Plan
              </a>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md">
              <h4 className="text-xl font-bold mb-4">Enterprise</h4>
              <p className="text-4xl font-extrabold mb-4">$99<span className="text-lg">/mo</span></p>
              <ul className="mb-6 space-y-2">
                <li>Unlimited Clients</li>
                <li>Dedicated Account Manager</li>
                <li>Custom Integrations</li>
              </ul>
              <a href="#" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
                Choose Plan
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-blue py-20 container mx-auto px-6">
        <h3 className="text-3xl font-bold text-center mb-12">Get in Touch</h3>
        <form className="max-w-xl mx-auto bg-white p-8 rounded-lg shadow-md">
          <input type="text" placeholder="Name" className="w-full mb-4 p-3 border rounded-lg" />
          <input type="email" placeholder="Email" className="w-full mb-4 p-3 border rounded-lg" />
          <textarea placeholder="Message" className="w-full mb-4 p-3 border rounded-lg"></textarea>
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-6 text-center">
        <p>&copy; {new Date().getFullYear()} SyncSpace. All rights reserved.</p>
      </footer>
      </main>
    </div>
  );
}


// export default function Home() {
//   return (
//     <main className="bg-gray-50 min-h-screen flex flex-col">
//       {/* Header */}
//       <header className="bg-black shadow-sm">
//         <div className="container mx-auto px-6 py-4 flex justify-between items-center">
//           <h1 className="text-2xl font-bold text-white">SyncSpace</h1>
//           <nav className="space-x-6">
//             <a href="#features" className="text-white hover:text-blue-600">Features</a>
//             <a href="#pricing" className="text-white hover:text-blue-600">Pricing</a>
//             <a href="#contact" className="text-white hover:text-blue-600">Contact</a>
//             <a href="login" className="text-white hover:text-yellow-300 font-semibold">Login</a>
//           </nav>
//         </div>
//       </header>

//       {/* Hero Section */}
//       <section className="flex flex-col items-center justify-center text-center py-20 bg-gradient-to-r from-orange-500 to-blue-600 text-white">
//         <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
//           The Smarter Way to Manage Your Clients
//         </h2>
//         <p className="max-w-2xl mb-6">
//           SyncSpace is your all-in-one client portal & CRM designed to help small businesses
//           manage leads, projects, and communication effortlessly.
//         </p>
//         <div className="space-x-4">
//           <a href="#pricing" className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200">
//             Get Started
//           </a>
//           <a href="#features" className="bg-blue-800 px-6 py-3 rounded-lg font-semibold hover:bg-blue-900">
//             Learn More
//           </a>
//         </div>
//       </section>

//       {/* Features Section */}
//       <section id="features" className="py-20 container mx-auto px-6">
//         <h3 className="text-3xl font-bold text-center mb-12">Powerful Features</h3>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//           <div className="bg-gradient-to-r from-pink-500 to-purple-600 p-6 rounded-lg shadow-md text-center">
//             <h4 className="text-xl font-bold mb-2 text-white-600">Client Dashboard</h4>
//             <p>Centralized space for clients to access updates, invoices, and files securely.</p>
//           </div>
//           <div className="bg-gradient-to-r from-yellow-500 to-black-600 p-6 rounded-lg shadow-md text-center">
//             <h4 className="text-xl font-bold mb-2 text-blue-600">Lead Management</h4>
//             <p>Track potential customers, follow up, and close deals with ease.</p>
//           </div>
//           <div className="bg-gradient-to-r from-blue-500 to-green-600 p-6 rounded-lg shadow-md text-center">
//             <h4 className="text-xl font-bold mb-2 text-black-600">Automated Reminders</h4>
//             <p>Stay on top of meetings, deadlines, and payments with smart notifications.</p>
//           </div>
//         </div>
//       </section>

//       {/* Pricing Section */}
//       <section id="pricing" className="bg-gray-100 py-20">
//         <div className="container mx-auto px-6 text-center">
//           <h3 className="text-3xl font-bold mb-12">Simple Pricing</h3>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             <div className="bg-white p-8 rounded-lg shadow-md">
//               <h4 className="text-xl font-bold mb-4">Starter</h4>
//               <p className="text-4xl font-extrabold mb-4">$9<span className="text-lg">/mo</span></p>
//               <ul className="mb-6 space-y-2">
//                 <li>Up to 5 Clients</li>
//                 <li>Email Support</li>
//                 <li>Basic CRM Tools</li>
//               </ul>
//               <a href="#" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
//                 Choose Plan
//               </a>
//             </div>

//             <div className="bg-orange-400 text-white p-8 rounded-lg shadow-md transform scale-105">
//               <h4 className="text-xl font-bold mb-4">Pro</h4>
//               <p className="text-4xl font-extrabold mb-4">$29<span className="text-lg">/mo</span></p>
//               <ul className="mb-6 space-y-2">
//                 <li>Up to 50 Clients</li>
//                 <li>Priority Support</li>
//                 <li>Advanced CRM Features</li>
//               </ul>
//               <a href="#" className="bg-white text-blue-600 px-6 py-2 rounded-lg hover:bg-gray-200">
//                 Choose Plan
//               </a>
//             </div>

//             <div className="bg-white p-8 rounded-lg shadow-md">
//               <h4 className="text-xl font-bold mb-4">Enterprise</h4>
//               <p className="text-4xl font-extrabold mb-4">$99<span className="text-lg">/mo</span></p>
//               <ul className="mb-6 space-y-2">
//                 <li>Unlimited Clients</li>
//                 <li>Dedicated Account Manager</li>
//                 <li>Custom Integrations</li>
//               </ul>
//               <a href="#" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
//                 Choose Plan
//               </a>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Contact Section */}
//       <section id="contact" className="bg-blue py-20 container mx-auto px-6">
//         <h3 className="text-3xl font-bold text-center mb-12">Get in Touch</h3>
//         <form className="max-w-xl mx-auto bg-white p-8 rounded-lg shadow-md">
//           <input type="text" placeholder="Name" className="w-full mb-4 p-3 border rounded-lg" />
//           <input type="email" placeholder="Email" className="w-full mb-4 p-3 border rounded-lg" />
//           <textarea placeholder="Message" className="w-full mb-4 p-3 border rounded-lg"></textarea>
//           <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
//             Send Message
//           </button>
//         </form>
//       </section>

//       {/* Footer */}
//       <footer className="bg-gray-900 text-gray-300 py-6 text-center">
//         <p>&copy; {new Date().getFullYear()} SyncSpace. All rights reserved.</p>
//       </footer>
//     </main>
//   );
// }
