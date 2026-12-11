
export default function About() {
  const stats = [
    ["2+", "Years Learning"],
    ["10+", "Projects Built"],
    ["5+", "Technologies"],
    ["100%", "Dedication"],
  ];

  return (
    <section
      id="about"
      className="w-full min-h-screen bg-[#080b14] px-6 py-24 flex items-center justify-center"
    >
      <div className="w-full max-w-[70vw] mx-auto">

        {/* Heading */}
        <div className="text-center my-10">
          <p className="text-sm uppercase tracking-[4px] text-purple-400 mb-3">
            Get to know me
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white">
            About <span className="gradient-text">Me</span>
          </h2>

          <div className="w-20 h-1 gradient-bg rounded-full mx-auto mt-5" />
        </div>

        {/* Centered About Card */}
        <div className="glass w-full mx-auto my-10 rounded-3xl p-8 md:p-14 text-center border border-white/10">

          <div className="max-w-3xl mx-auto flex flex-col items-center justify-center text-center">
            <h3 className="text-2xl md:text-3xl font-semibold text-white mb-6">
              Passionate Frontend Developer
            </h3>

            <p className="text-gray-400 text-base md:text-lg leading-8 text-center">
              I'm a passionate Frontend Developer who loves
              creating beautiful, responsive, and functional
              websites. I enjoy solving problems, exploring
              new technologies, and building digital experiences
              that make a difference.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mt-14">
            {stats.map(([number, label]) => (
              <div
                key={label}
                className="group p-6 md:p-8 rounded-2xl bg-white/3
                border border-white/10
                hover:border-purple-500/50
                hover:bg-purple-500/10
                transition-all duration-300 flex flex-col items-center justify-center"
              >
                <h3 className="text-3xl md:text-4xl font-bold gradient-text group-hover:scale-110 transition-transform duration-300">
                  {number}
                </h3>

                <p className="text-gray-400 text-sm md:text-base mt-3">
                  {label}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
