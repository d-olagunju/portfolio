import Link from 'next/link'

export default function Home() {
  const projects = [
    {
      title: "Convo Meal Ticketer",
      description: "A full-stack, offline-first QR ticketing system for event meal distribution. Features real-time admin analytics, anti-fraud manual codes, and PWA support.",
      tech: ["Next.js", "Supabase", "Tailwind CSS", "PWA", "Telegram API"],
      liveLink: "https://meal-ticket-82am.vercel.app/vendor", 
      githubLink: "https://github.com/d-olagunju/meal-ticket-",
      demoInfo: (
        <>
          <p className="font-bold text-gray-300 mb-1">🔑 Test the Vendor Scanner:</p>
          <p className="text-gray-400 mb-1"><strong className="text-blue-400">Username:</strong> <code className="bg-gray-800 px-1 rounded">demo_vendor</code></p>
          <p className="text-gray-400 mb-2"><strong className="text-blue-400">Password:</strong> <code className="bg-gray-800 px-1 rounded">demo123</code></p>
          <p className="text-xs text-gray-500 italic">Click "Start Scanning" then click the Demo Mode text to simulate a scan.</p>
        </>
      )
    },
    {
      title: "Local Business Booking System",
      description: "A seamless scheduling platform for service businesses. Features real-time slot management, an admin dashboard for tracking appointments, and instant Telegram push notifications for new bookings.",
      tech: ["Next.js", "Supabase", "Tailwind CSS", "Telegram API"],
      liveLink: "https://booking-system-two-alpha.vercel.app", // Replace with your actual vercel link
      githubLink: "https://github.com/d-olagunju/booking-system",
      demoInfo: (
        <>
          <p className="font-bold text-gray-300 mb-1">🔑 Test the Admin Dashboard:</p>
          <p className="text-gray-400 mb-2"><strong className="text-blue-400">Admin PIN:</strong> <code className="bg-gray-800 px-1 rounded">1234</code></p>
          <p className="text-xs text-gray-500 italic">Book an appointment on the main page, then log in to the admin dashboard to manage it.</p>
        </>
      )
    }
  ]

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-blue-500/30">
      
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center min-h-screen px-4 text-center">
        <div className="max-w-3xl">
          <p className="text-blue-500 font-mono mb-4 tracking-widest uppercase text-sm">Full-Stack Developer</p>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white to-gray-500 text-transparent bg-clip-text">
            Hi, I'm Abdulraheem Olagunju.
          </h1>
          <p className="text-lg md:text-xl text-gray-400 mb-10 leading-relaxed">
            I build high-performance web applications that solve real-world problems. Specialized in Next.js, React, and Supabase.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="#projects" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-colors">
              View My Work
            </Link>
            <a href="mailto:olagunjuabdulraheem@gmail.com" className="border border-gray-700 hover:border-gray-500 text-white font-bold py-3 px-8 rounded-lg transition-colors">
              Contact Me
            </a>
          </div>
        </div>
      </section>

      {/* AI Workflow Section */}
      <section className="py-20 bg-[#0d1117] border-y border-gray-800">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">AI-Augmented Development</h2>
          <p className="text-gray-400 max-w-2xl mx-auto mb-10 text-sm md:text-base">
            I leverage advanced AI models and prompt engineering to architect robust systems, accelerate debugging, and ship production-ready applications faster than traditional workflows.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="bg-[#161b22] p-6 rounded-xl border border-gray-700">
              <div className="text-2xl mb-3">⚡</div>
              <h3 className="text-lg font-bold mb-2 text-white">Rapid Prototyping</h3>
              <p className="text-sm text-gray-400">Using AI to generate boilerplate, design database schemas, and structure components, allowing me to focus on complex logic and UX.</p>
            </div>
            <div className="bg-[#161b22] p-6 rounded-xl border border-gray-700">
              <div className="text-2xl mb-3">🧠</div>
              <h3 className="text-lg font-bold mb-2 text-white">Prompt Engineering</h3>
              <p className="text-sm text-gray-400">Writing precise, context-aware prompts to solve architecture bottlenecks, generate secure API routes, and optimize queries.</p>
            </div>
            <div className="bg-[#161b22] p-6 rounded-xl border border-gray-700">
              <div className="text-2xl mb-3">🛡️</div>
              <h3 className="text-lg font-bold mb-2 text-white">Code Review & Security</h3>
              <p className="text-sm text-gray-400">Pair-programming with AI to catch edge cases, ensure TypeScript type safety, and harden backend security policies (like RLS).</p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-4 max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 border-b border-gray-800 pb-4">Featured Projects</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-[#111111] border border-gray-800 rounded-2xl p-6 hover:border-gray-600 transition-colors group flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold mb-2 group-hover:text-blue-400 transition-colors">{project.title}</h3>
                <p className="text-gray-400 mb-4 text-sm leading-relaxed">{project.description}</p>
                
                <div className="bg-[#161b22] border border-gray-700 p-3 rounded-lg mb-6 text-sm">
                  {project.demoInfo}
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map(t => (
                    <span key={t} className="bg-blue-500/10 text-blue-400 text-xs px-2 py-1 rounded border border-blue-500/20">{t}</span>
                  ))}
                </div>
              </div>

              <div className="flex gap-4 mt-auto">
                <a href={project.liveLink} target="_blank" className="text-sm font-bold text-white hover:text-blue-400 transition-colors underline decoration-blue-500 underline-offset-4">
                  Live Demo →
                </a>
                <a href={project.githubLink} target="_blank" className="text-sm font-bold text-white hover:text-blue-400 transition-colors underline decoration-blue-500 underline-offset-4">
                  Source Code
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8 text-center text-gray-500 text-sm">
        <p>© 2026 Abdulraheem Olagunju. Built with Next.js & Tailwind.</p>
      </footer>
    </main>
  )
}