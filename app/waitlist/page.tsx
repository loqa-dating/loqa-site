"use client"

import { useState } from "react"

export default function Waitlist() {

  const [form,setForm] = useState({
    name:"",
    email:"",
    phone:""
  })

  const [submitted,setSubmitted] = useState(false)

  async function submit(e:any){
    e.preventDefault()

    await fetch("/api/waitlist",{
      method:"POST",
      body:JSON.stringify(form)
    })

    setSubmitted(true)
  }

  return (

    <main className="relative min-h-screen flex items-center justify-center text-white">

      {/* Background image */}
      <img
        src="/hero.jpg"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* SUCCESS STATE */}
      {submitted ? (

        <div className="relative backdrop-blur-lg bg-white/10 p-12 rounded-2xl text-center space-y-6 max-w-md shadow-xl animate-fade">

          <h1 className="text-3xl font-semibold">
            You're on the waitlist 🎉
          </h1>

          <p className="text-white/80">
            We'll let you know when Loqa launches.
          </p>

          <a
            href="/"
            className="inline-block bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition"
          >
            Back to home
          </a>

        </div>

      ) : (

        /* FORM */

        <form
          onSubmit={submit}
          className="relative backdrop-blur-lg bg-white/10 p-10 rounded-2xl w-[90%] max-w-md space-y-6 shadow-xl"
        >

          <h1 className="text-3xl font-semibold text-center">
            Join the Waitlist
          </h1>

          <input
            placeholder="Name"
            className="w-full p-3 rounded-lg bg-white/20 placeholder-white/70 focus:outline-none"
            onChange={e=>setForm({...form,name:e.target.value})}
          />

          <input
            placeholder="Email"
            className="w-full p-3 rounded-lg bg-white/20 placeholder-white/70 focus:outline-none"
            onChange={e=>setForm({...form,email:e.target.value})}
          />

          <input
            placeholder="Phone"
            className="w-full p-3 rounded-lg bg-white/20 placeholder-white/70 focus:outline-none"
            onChange={e=>setForm({...form,phone:e.target.value})}
          />

          <button
            className="w-full bg-white text-black p-3 rounded-full font-semibold hover:bg-gray-200 transition"
          >
            Let's get loqa
          </button>

        </form>

      )}

    </main>
  )
}