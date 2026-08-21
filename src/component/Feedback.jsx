import React, { useState } from "react";
import Footer from "./Footer";

const Feedback = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [graduationYear, setGraduationYear] = useState("");
  const [category, setCategory] = useState("Website / Portal");
  const [rating, setRating] = useState(0);
  const [message, setMessage] = useState("");
  const [anonymous, setAnonymous] = useState(false);
  const [showYearMenu, setShowYearMenu] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    // Check required fields
    if (!category || !rating || !message.trim()) {
      alert("Please fill in all required fields.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("http://localhost:5000/api/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          graduationYear,
          category,
          rating,
          message,
          anonymous,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to submit feedback.");
      }

      console.log("Feedback submitted:", data);

      setSubmitted(true);
    } catch (error) {
      console.error("Submission error:", error);
      alert("Failed to submit feedback. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section className="min-h-screen w-full bg-black pt-[32vw] lg:pt-[13vw] pb-[10vw]">

        {/* Heading */}
        <div className="w-full flex flex-col items-center">
          <h1 className="heading opacity-[1] lg:text-[6vw] font-semibold uppercase text-orange-200 text-[12vw]">
            Feedback
          </h1>

          <p className="para lg:w-[70%] w-[85%] mt-[3vw] lg:mt-[1vw] opacity-[.8] text-orange-100 text-center lg:text-[1.5vw] text-[4vw] font-sans">
            Your feedback helps us improve our events, initiatives, and
            alumni-student community.
          </p>
        </div>

        {/* Feedback Form */}
        <div className="feedback-form mx-auto mt-[10vw] lg:mt-[4vw] w-[88%] lg:w-[82%] border border-white/50 rounded-[4vw] lg:rounded-[2vw] px-[5vw] py-[7vw] lg:px-[4vw] lg:py-[3vw]">

          {/* First Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[5vw] lg:gap-[2vw]">

            {/* Full Name */}
            <div>
              <label className="block text-orange-100 opacity-[.85] text-[4vw] lg:text-[1.2vw] mb-[2vw] lg:mb-[0.7vw]">
                Full Name
              </label>

              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={anonymous}
                className="w-full bg-black border border-white/40 rounded-[2vw] lg:rounded-[0.8vw] px-[4vw] py-[3vw] lg:px-[1.2vw] lg:py-[1vw] text-white text-[4vw] lg:text-[1.1vw] outline-none focus:border-orange-200 disabled:opacity-40"
              />
            </div>

            {/* Graduation Year */}
            <div>
              <label className="block text-orange-100 opacity-[.85] text-[4vw] lg:text-[1.2vw] mb-[2vw] lg:mb-[0.7vw]">
                Graduation Year
              </label>

              <div className="relative">
                <input
                  type="text"
                  value={graduationYear}
                  onChange={(e) => {
                    setGraduationYear(e.target.value);
                    setShowYearMenu(false);
                  }}
                  placeholder="Enter graduation year"
                  inputMode="numeric"
                  className="w-full bg-black border border-white/40 rounded-[2vw] lg:rounded-[0.8vw] px-[4vw] py-[3vw] lg:px-[1.2vw] lg:py-[1vw] pr-[12vw] lg:pr-[4vw] text-white placeholder:text-white/40 text-[4vw] lg:text-[1.1vw] outline-none focus:border-orange-200"
                />

                <button
                  type="button"
                  onClick={() => setShowYearMenu(!showYearMenu)}
                  className="absolute right-[3vw] lg:right-[1vw] top-1/2 -translate-y-1/2 text-orange-200 text-[5vw] lg:text-[1.4vw]"
                  aria-label="Select graduation year"
                >
                  ▼
                </button>

                {showYearMenu && (
                  <div className="absolute z-30 mt-[1vw] lg:mt-[0.4vw] w-full max-h-[45vw] lg:max-h-[15vw] overflow-y-auto rounded-[2vw] lg:rounded-[0.8vw] border border-white/30 bg-black shadow-xl">
                    {[
                      "2029",
                      "2028",
                      "2027",
                      "2026",
                      "2025",
                      "2024",
                      "2023",
                      "2022",
                      "2021",
                      "2020",
                      "2019",
                      "2018",
                      "2017",
                      "2016",
                      "2015",
                      "2014",
                      "2013",
                      "2012",
                      "2011",
                      "2010",
                    ].map((year) => (
                      <button
                        key={year}
                        type="button"
                        onClick={() => {
                          setGraduationYear(year);
                          setShowYearMenu(false);
                        }}
                        className="block w-full px-[4vw] py-[2.5vw] lg:px-[1.2vw] lg:py-[0.7vw] text-left text-white text-[4vw] lg:text-[1.1vw] hover:bg-orange-200 hover:text-black"
                      >
                        {year}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Second Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[5vw] lg:gap-[2vw] mt-[5vw] lg:mt-[2vw]">

            {/* Email */}
            <div>
              <label className="block text-orange-100 opacity-[.85] text-[4vw] lg:text-[1.2vw] mb-[2vw] lg:mb-[0.7vw]">
                Email
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={anonymous}
                className="w-full bg-black border border-white/40 rounded-[2vw] lg:rounded-[0.8vw] px-[4vw] py-[3vw] lg:px-[1.2vw] lg:py-[1vw] text-white text-[4vw] lg:text-[1.1vw] outline-none focus:border-orange-200 disabled:opacity-40"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-orange-100 opacity-[.85] text-[4vw] lg:text-[1.2vw] mb-[2vw] lg:mb-[0.7vw]">
                Category
              </label>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-black border border-white/40 rounded-[2vw] lg:rounded-[0.8vw] px-[4vw] py-[3vw] lg:px-[1.2vw] lg:py-[1vw] text-orange-100 text-[4vw] lg:text-[1.1vw] outline-none focus:border-orange-200"
              >
                <option>Website / Portal</option>
                <option>Events</option>
                <option>Alumni Network</option>
                <option>SAIC Initiatives</option>
                <option>Suggestions</option>
                <option>Other</option>
              </select>
            </div>
          </div>

          {/* Rating */}
          <div className="mt-[7vw] lg:mt-[3vw]">
            <p className="text-orange-100 opacity-[.85] text-[4vw] lg:text-[1.2vw] mb-[2vw] lg:mb-[1vw]">
              Overall Experience
            </p>

            <div className="flex gap-[2vw] lg:gap-[0.8vw]">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className={`text-[8vw] lg:text-[2.5vw] leading-none transition duration-200 ${
                    star <= rating
                      ? "text-orange-200 scale-110"
                      : "text-white/40"
                  }`}
                >
                  ★
                </button>
              ))}
            </div>
          </div>

          {/* Message */}
          <div className="mt-[7vw] lg:mt-[3vw]">
            <label className="block text-orange-100 opacity-[.85] text-[4vw] lg:text-[1.2vw] mb-[2vw] lg:mb-[0.7vw]">
              Your Message
            </label>

            <textarea
              rows="6"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us what worked and what could be better..."
              className="w-full resize-none bg-black border border-white/40 rounded-[2vw] lg:rounded-[0.8vw] px-[4vw] py-[3vw] lg:px-[1.2vw] lg:py-[1vw] text-white text-[4vw] lg:text-[1.1vw] outline-none focus:border-orange-200"
            />
          </div>

          {/* Bottom Section */}
          <div className="mt-[7vw] lg:mt-[3vw] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-[5vw]">

            {/* Anonymous */}
            <label className="flex items-center gap-[2vw] lg:gap-[0.7vw] text-orange-100 text-[4vw] lg:text-[1.1vw] cursor-pointer">
              <input
                type="checkbox"
                checked={anonymous}
                onChange={(e) => setAnonymous(e.target.checked)}
                className="h-[4vw] w-[4vw] lg:h-[1.2vw] lg:w-[1.2vw] accent-orange-200"
              />

              Keep Anonymous
            </label>

            {/* Submit */}
            <button
              type="button"
              onClick={handleSubmit}
              disabled={loading || submitted}
              className={`font-semibold rounded-full px-[9vw] py-[3vw] lg:px-[3vw] lg:py-[1vw] text-[4vw] lg:text-[1.2vw] transition duration-300 ${
                submitted
                  ? "bg-green-500 text-white"
                  : "bg-orange-200 text-black hover:bg-orange-100 hover:scale-105"
              }`}
            >
              {loading
                ? "Submitting..."
                : submitted
                ? "Submitted ✓"
                : "Submit Feedback"}
            </button>
          </div>
        </div>
      </section>

      {/* Existing SAIC Footer */}
      <Footer />
    </>
  );
};

export default Feedback;