"use client";

import Link from "next/link";

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-white text-black">
           <section className="bg-[#4BBC88] text-white py-20 px-6 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
                About Us
            </h1>
            <p className="max-w-2xl mx-auto text-lg opacity-90">
                EthioJobs University Event is Dedicated to {" "}
                <span className="font-semibold">connecting students across Ethiopia</span>{" "}
                with the latest events,trainings, and university opportunities
            </p>
           </section>
  
        <section className="max-w-5xl mx-auto py-16 px-6 grid md:grid-cols-2 gap-10 items-center">
            <img
            src="/about-hero.png"
            alt="students collaborating"
            className="rounded-2xl shadow-lg"
            />
            <div>
                <h2 className="text-2xl md:text-3x1 font-semibold text-gray-900">
                Our Mission And Vision
                </h2>
                <p className="text-gray-600 leading-relaxed mb-4">
                    our mission is to make studentes life easier by proviing a single platform where opportunities are accessible,organized,
                    and easy to explore.we believe every Ethiopian student deserves equal access to quality events, trainings, and resources.

                </p>
                <p className="text-gray-600 leading-relaxed">
                    Our vision is to empower students nationwide, bridging the gap
                    between universities and learners, and shaping the next generation
                    of leaders.
                </p>
                <section className="bg-gray-50 py-16 px-6">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-gray-900">
                            Our Story
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            EthioJobs University Event was born from a simple observation:
                            students often miss out on opportunities because information is
                            scattered across different universities and platforms. To solve
                            this, we built a hub where events, trainings, and university updates
                            are gathered in one accessible space. A platform{" "}
                           <span className="font-semibold text-[#4BBC88]">
                            built by students, for students
                        </p>
                    </div>
                </section>
                <section className="py-16 px-6">
                    <div className="max-w-5xl mx-auto text-center">
                     <h2 className="text-2x1 md:text-3xl font-semibold mb-10 text-gray-900">
                        Our Core Values
                     </h2>
                    <div className="grid md:grid-cols-3 gap-8">
                       <p className="text-gray-600">
                        We connect students, universities, and organizations in one
                        inclusive community.
                       </p>    
                    </div>
                    <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition">
                       <h3 className="text-lg font-semibold mb-2 text-[#4BBC88]">Growth</h3>
                       <p className="text-gray-600">
                         We support students with trainings, mentorship, and networking
                         opportunities to help them thrive
                        </p> 
                    </div>
                    <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition">
                        <h3 className="text-lg font-semibold mb-2 text-[4BBC88]">
                            Innovation
                        </h3>
                    <p className="text-gray-600">
                        We use technology to make access to opportunities seamless,
                          modern, and impactful.
                    </p>
                    </div> 
                    </div>
                </section>
              <section className="py-20 px-6 text-center bg-gradient-to-r from-[#f6fef9] to-[#e9fdf3]">
                <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-gray-900">
                    Join Thousands of Students
                </h2>
                <p className="text-gray-600 max-w-2xl mx-auto mb-6">
                 Become part of Ethiopia’s growing student community. Discover events,
                 learn from trainings, and never miss opportunities that matter. 
                </p>
                <Link 
                href="/login"
                className="inline-block bg-[#4BBC88] hover:bg-[#3aa971] text-white px-6 py-3 rounded-xl font-medium transition">
                Get Started
                </Link>
              </section>
            </div>
        </section>
        </div>
    );
}