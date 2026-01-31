'use client'

import { useState } from 'react'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: "Who can participate in YUKTHI 2026?",
      answer: "YUKTHI is open to all college students, regardless of their major or year. We encourage interdisciplinary teams of 2-4 members."
    },
    {
      question: "Is there a registration fee?",
      answer: "No, participation in YUKTHI 2026 is completely free. We want to make innovation accessible to everyone."
    },
    {
      question: "Do I need to have a team?",
      answer: "You can register as an individual, but we recommend forming a team of 2-4 members. If you don't have a team, we'll have a team formation session at the start of the event."
    },
    {
      question: "What if I don't have an idea?",
      answer: "That's completely fine! We'll have brainstorming sessions and mentors to help you come up with a viable problem statement during the hackathon."
    },
    {
      question: "Will food and accommodation be provided?",
      answer: "Yes, we will provide meals, snacks, and resting areas for all participants throughout the 24-hour duration of the hackathon."
    }
  ]

  return (
    <section id="faq" className="section-padding">
      <div className="container-custom max-w-3xl">
        <div className="text-center mb-12">
          <div className="section-subtitle">GOT QUESTIONS?</div>
          <h2 className="section-title">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-800 rounded-2xl overflow-hidden transition-all duration-300 hover:border-gray-700"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left bg-gray-900/30 hover:bg-gray-900/50 transition-colors"
              >
                <span className="font-medium text-lg pr-8">{faq.question}</span>
                <span className={`text-accent-blue text-2xl transition-transform duration-300 ${openIndex === index ? 'rotate-45' : ''}`}>
                  +
                </span>
              </button>
              
              <div
                className={`
                  overflow-hidden transition-all duration-300 ease-in-out
                  ${openIndex === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}
                `}
              >
                <div className="p-6 pt-0 text-gray-400 leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
