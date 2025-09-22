"use client"
import React, { useState } from "react"

const Page: React.FC = () => {
  const [page, setPage] = useState<"home" | "about" | "contact">("home")

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 text-gray-800 font-sans flex flex-col">
      {/* Navbar */}
      <header className="bg-white shadow-md fixed top-0 w-full z-10">
        <nav className="flex justify-center gap-8 p-4 font-semibold text-lg">
          <button onClick={() => setPage("home")} className={`${page==="home" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-600"} hover:text-blue-500`}>Home</button>
          <button onClick={() => setPage("about")} className={`${page==="about" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-600"} hover:text-blue-500`}>About</button>
          <button onClick={() => setPage("contact")} className={`${page==="contact" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-600"} hover:text-blue-500`}>Contact</button>
        </nav>
      </header>

      {/* Pages */}
      <main className="pt-28 px-6 flex-1">
        {/* Home Page */}
        {page==="home" && (
          <section className="max-w-5xl mx-auto text-center space-y-8">
            <h1 className="text-5xl font-extrabold text-blue-700">Welcome to Abdul Rehman's Website</h1>
            <p className="text-lg text-gray-700 leading-relaxed">
              Ye website Next.js 15, TypeScript aur TailwindCSS ka use karke banayi gayi hai. 
              Home page par aapko ek clean aur professional hero section milega jo user ko attract karta hai. 
              Neeche features aur highlights diye gaye hain jo website ki khasusiyat ko batate hain.
            </p>

            <img src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80" alt="Business Team" className="mx-auto rounded-xl shadow-lg w-128 max-w-3xl"/>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
              <div className="p-6 bg-white rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-blue-600 mb-2">🚀 Fast Performance</h3>
                <p className="text-gray-600 text-sm leading-relaxed">Next.js ke SSR aur SSG features ki wajah se ye website lightning-fast load hoti hai aur SEO-friendly hai.</p>
              </div>
              <div className="p-6 bg-white rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-blue-600 mb-2">🎨 Modern UI</h3>
                <p className="text-gray-600 text-sm leading-relaxed">TailwindCSS ki madad se clean aur stylish UI banayi gayi hai jo responsive aur professional hai.</p>
              </div>
              <div className="p-6 bg-white rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-blue-600 mb-2">⚡ Scalable Code</h3>
                <p className="text-gray-600 text-sm leading-relaxed">TypeScript use karne se code scalable aur maintainable hai, jo bade projects ke liye perfect hai.</p>
              </div>
            </div>
          </section>
        )}

        {/* About Page */}
        {page==="about" && (
          <section className="max-w-5xl mx-auto text-center space-y-8">
            <h2 className="text-4xl font-bold text-blue-700">About Abdul Rehman</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Main Abdul Rehman hoon, ek passionate web developer jo modern web apps aur professional websites banata hoon. 
              Mera focus hamesha clean design, responsive layouts aur fast performance par hota hai.
            </p>

            <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80" alt="About" className="rounded-lg shadow-md w-128 mx-auto"/>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-2xl font-semibold text-blue-600 mb-3">🎯 Mission</h3>
                <p className="text-gray-600">Mera mission hai ke har business aur individual ke liye ek strong online presence banayi jaye jo unke goals ko support kare.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-2xl font-semibold text-blue-600 mb-3">👨‍💻 Skills</h3>
                <ul className="list-disc text-gray-600 text-left pl-5 space-y-2">
                  <li>Next.js 15 & React</li>
                  <li>TypeScript Development</li>
                  <li>TailwindCSS UI Design</li>
                  <li>Responsive Web Apps</li>
                </ul>
              </div>
            </div>
          </section>
        )}

        {/* Contact Page */}
        {page==="contact" && (
          <section className="max-w-5xl mx-auto text-center space-y-8">
            <h2 className="text-4xl font-bold text-blue-700">Contact</h2>
            <p className="text-lg text-gray-700">Neeche diye gaye details ke zariye aap mujhse rabta kar saktay hain:</p>

            <div className="space-y-3 text-lg">
              <a href="mailto:abdulrehmanbhatti976@gmail.com" className="block text-blue-600 hover:underline">📧 abdulrehmanbhatti976@gmail.com</a>
              <a href="tel:+923458229007" className="block text-blue-600 hover:underline">📞 345 8229007</a>
            </div>

            <form className="bg-white p-6 rounded-lg shadow-md max-w-xl mx-auto space-y-4 mt-6">
              <input type="text" placeholder="Your Name" className="w-full border rounded-lg p-3"/>
              <input type="email" placeholder="Your Email" className="w-full border rounded-lg p-3"/>
              <textarea placeholder="Your Message" className="w-full border rounded-lg p-3 h-28"/>
              <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">Send Message</button>
            </form>
          </section>
        )}
      </main>
    </div>
  )
}

export default Page
