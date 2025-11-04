"use client";
import data from "../../portfolioData.json";

export default function Home() {
  return (
    <div className="container mx-0">
      <header className="bg-slate-400 py-3">
        {/*Navigation bar */}
        <nav className="flex items-center py-8 px-14 justify-between">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-gray-700 ">My Portfolio</h1>
            <div className="ml-10">
              <ul className="md:flex space-x-8 hidden ">
                <li>
                  <a href="#" className="text-gray-800 font-semibold">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-800 font-semibold">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-800 font-semibold">
                    Projects
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-800 font-semibold">
                    Achievements
                  </a>
                </li>
              </ul>
            </div>
          </div>
          {/* <div className="lg:flex hidden items-center space-x-3 py-3 px-6 bg-indigo-600 text-white rounded-lg  transition-all duration-400 transform hover:scale-105 cursor-pointer hover:shadow-lg">
            <button>Book 1:1 Consultation</button>
            <span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M11 19l-7-7 7-7m8 14l-7-7 7-7"
                />
              </svg>
            </span>
          </div> */}
        </nav>
        {/* End Navigation Bar */}

        {/*-- Section Hero */}
        {/* Box left */}
        <div className="md:flex space-x-16 mt-20 md:mr-0 mr-10">
          <div className="md:flex items-center pl-16 ">
            <div className="">
              <h1 className="lg:text-5xl font-bold leading-tight text-3xl">
                {data.personal.headLine}
              </h1>
              <p className="mt-4 text-lg font-normal italic">
                {data.personal.bio}
              </p>
              <div className="flex mt-10 w-40 items-center space-x-3 py-3 px-6 bg-indigo-600 text-white rounded-lg  transition-all duration-400 transform hover:scale-105 cursor-pointer hover:shadow-lg">
                <button
                  className="text-lg text-md"
                  onClick={() => {
                    const link = document.createElement("a");
                    link.href = "/resume_anuplab_chatterjee.pdf"; // Path relative to public folder
                    link.download = "resume_anuplab_chatterjee.pdf"; // Suggested name for download
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                  }}
                >
                  Resume
                </button>
                <span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M11 19l-7-7 7-7m8 14l-7-7 7-7"
                    />
                  </svg>
                </span>
              </div>
            </div>
          </div>
          {/* Box right */}
          <div className="max-w-lg pr-24 md:flex justify-center items-center  hidden">
            <img
              width={300}
              height={250}
              className="rounded-lg"
              src="picture.jpeg"
              alt="personal image"
            />
          </div>
        </div>

        {/* Show Brand */}
        <div className="hidden lg:block">
          <ul className="flex mt-32 space-x-36 justify-center">
            <li>
              <a
                href={data.links.x_handle}
                className="text-2xl font-semibold text-gray-600"
              >
                X
              </a>
            </li>
            <li>
              <a
                href={data.links.linkedIn}
                className="text-2xl font-semibold text-gray-600"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href={data.links.github}
                className="text-2xl font-semibold text-gray-600"
              >
                Github
              </a>
            </li>
          </ul>
        </div>
      </header>

      {/*About section */}
      <div className="container mx-auto bg-slate-300">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 bg-slate-300">
          <div className="p-4 rounded-lg shadow-lg overflow max-w-lg m-8">
            <h1 className="lg:text-2xl font-bold">About Me</h1>
            <br />
            <p className="text-gray-600 text-md mb-4">{data.about.intro}</p>
          </div>
          <div className="p-4 rounded-lg shadow-lg overflow max-w-lg m-8">
            <h2 className="lg:text-2xl font-bold">Years of Experience</h2>
            <div className="lg:text-4xl font-bold mx-3 my-2">
              {data.about.yoe}
            </div>
            <br />
            <h2 className="lg:text-2xl font-bold">
              Total Projects Involved In
            </h2>
            <div className="lg:text-4xl font-bold mx-3 my-2">
              {data.about.projCount}
            </div>
            <br />
            <h2 className="lg:text-2xl font-bold">Total Deliveries Made</h2>
            <div className="lg:text-4xl font-bold mx-3 my-2">
              {data.about.delivery}
            </div>
          </div>
        </div>
      </div>

      {/*Project Details*/}
      <div className="container mx-auto bg-gray-200 p-10">
        <h2 className="text-2xl font-bold">Project Details</h2>
        <hr className="my-3" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/*Card -1*/}
          <div className="bg-stone-50 p-6 rounded-lg shadow-lg relative bg-transparent">
            <div className="flex justify-end">
              <a href={data.projects.proj1.github} className="mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="25"
                  height="25"
                  fill="currentColor"
                  className="bi bi-github"
                  viewBox="0 0 16 16"
                >
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8" />
                </svg>
              </a>
            </div>

            <h3 className="text-xl font-bold mb-1">
              {data.projects.proj1.name}
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              By {data.projects.proj1.author} | {data.projects.proj1.date}
            </p>

            <div className="flex space-x-2 mb-4">
              {data.projects.proj1.tags.split(",").map((tag, index) => (
                <span
                  key={index}
                  className="bg-blue-100 text-blue-500 text-xs font-semibold px-2 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>

            <p className="text-gray-600 mb-6">{data.projects.proj1.desc}</p>
          </div>

          {/*Card -2*/}
          <div className="bg-stone-50 p-6 rounded-lg shadow-lg relative bg-transparent">
            <div className="flex justify-end">
              <a href="#" className="text-red-500 font-bold mb-4">
                Article Coming Soon
              </a>
            </div>

            <h3 className="text-xl font-bold mb-1">
              {data.projects.proj2.name}
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              By {data.projects.proj2.author} | {data.projects.proj2.date}
            </p>

            <div className="flex space-x-2 mb-4">
              {data.projects.proj2.tags.split(",").map((tag, index) => (
                <span
                  key={index}
                  className="bg-yellow-100 text-yellow-500 text-xs font-semibold px-2 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>

            <p className="text-gray-600 mb-6">{data.projects.proj2.desc}</p>
          </div>

          {/*Card -3*/}
          <div className="bg-stone-50 p-6 rounded-lg shadow-lg relative bg-transparent">
            <div className="flex justify-end">
              <a href="#" className="text-red-500 font-bold mb-4">
                Coming Soon
              </a>
            </div>

            <h3 className="text-xl font-bold mb-1">
              {data.projects.proj3.name}
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              By {data.projects.proj3.author} | {data.projects.proj3.date}
            </p>

            <div className="flex space-x-2 mb-4">
              {data.projects.proj3.tags.split(",").map((tag, index) => (
                <span
                  key={index}
                  className="bg-yellow-100 text-yellow-500 text-xs font-semibold px-2 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>

            <p className="text-gray-600 mb-6">{data.projects.proj3.desc}</p>
          </div>

          {/*Card -4*/}
          <div className="bg-stone-50 p-6 rounded-lg shadow-lg relative bg-transparent">
            <div className="flex justify-end">
              <a href="#" className="text-red-500 font-bold mb-4">
                Coming Soon
              </a>
            </div>

            <h3 className="text-xl font-bold mb-1">
              {data.projects.proj4.name}
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              By {data.projects.proj4.author} | {data.projects.proj4.date}
            </p>

            <div className="flex space-x-2 mb-4">
              {data.projects.proj4.tags.split(",").map((tag, index) => (
                <span
                  key={index}
                  className="bg-blue-100 text-blue-500 text-xs font-semibold px-2 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>

            <p className="text-gray-600 mb-6">{data.projects.proj4.desc}</p>
          </div>
        </div>
      </div>

      {/*Achievement Timelines */}
      <section className="container px-10 flex flex-col justify-center bg-slate-200 overflow-hidden">
        <h1 className="font-bold text-2xl">Achievements</h1>
        <hr className="my-2" />
        <div className="w-full max-w-6xl mx-auto px-4 md:px-6 py-15">
          <div className="flex flex-col justify-center divide-y divide-slate-200 [&>*]:py-16">
            <div className="w-full max-w-3xl mx-auto">
              <div className="-my-6">
                <div className="relative pl-8 sm:pl-32 py-6 group">
                  <div className="font-medium text-indigo-500 mb-1 sm:mb-0">
                    {data.achievements.s1.title}
                  </div>

                  <div className="flex flex-col sm:flex-row items-start mb-1 group-last:before:hidden before:absolute before:left-2 sm:before:left-0 before:h-full before:px-px before:bg-slate-300 sm:before:ml-[6.5rem] before:self-start before:-translate-x-1/2 before:translate-y-3 after:absolute after:left-2 sm:after:left-0 after:w-2 after:h-2 after:bg-indigo-600 after:border-4 after:box-content after:border-slate-50 after:rounded-full sm:after:ml-[6.5rem] after:-translate-x-1/2 after:translate-y-1.5">
                    <time className="sm:absolute left-0 translate-y-0.5 inline-flex items-center justify-center text-xs font-semibold uppercase w-20 h-6 mb-3 sm:mb-0 text-emerald-600 bg-emerald-100 rounded-full">
                      {data.achievements.s1.year}
                    </time>
                    <div className="text-xl font-bold text-slate-900">
                      {data.achievements.s1.organization}
                    </div>
                  </div>

                  <div className="text-slate-500">
                    {data.achievements.s1.desc}
                  </div>
                </div>

                <div className="relative pl-8 sm:pl-32 py-6 group">
                  <div className="font-medium text-indigo-500 mb-1 sm:mb-0">
                    {data.achievements.s2.title}
                  </div>

                  <div className="flex flex-col sm:flex-row items-start mb-1 group-last:before:hidden before:absolute before:left-2 sm:before:left-0 before:h-full before:px-px before:bg-slate-300 sm:before:ml-[6.5rem] before:self-start before:-translate-x-1/2 before:translate-y-3 after:absolute after:left-2 sm:after:left-0 after:w-2 after:h-2 after:bg-indigo-600 after:border-4 after:box-content after:border-slate-50 after:rounded-full sm:after:ml-[6.5rem] after:-translate-x-1/2 after:translate-y-1.5">
                    <time className="sm:absolute left-0 translate-y-0.5 inline-flex items-center justify-center text-xs font-semibold uppercase w-20 h-6 mb-3 sm:mb-0 text-emerald-600 bg-emerald-100 rounded-full">
                      {data.achievements.s2.year}
                    </time>
                    <div className="text-xl font-bold text-slate-900">
                      {data.achievements.s2.organization}
                    </div>
                  </div>

                  <div className="text-slate-500">
                    {data.achievements.s2.desc}
                  </div>
                </div>

                <div className="relative pl-8 sm:pl-32 py-6 group">
                  <div className="font-medium text-indigo-500 mb-1 sm:mb-0">
                    {data.achievements.s3.title}
                  </div>

                  <div className="flex flex-col sm:flex-row items-start mb-1 group-last:before:hidden before:absolute before:left-2 sm:before:left-0 before:h-full before:px-px before:bg-slate-300 sm:before:ml-[6.5rem] before:self-start before:-translate-x-1/2 before:translate-y-3 after:absolute after:left-2 sm:after:left-0 after:w-2 after:h-2 after:bg-indigo-600 after:border-4 after:box-content after:border-slate-50 after:rounded-full sm:after:ml-[6.5rem] after:-translate-x-1/2 after:translate-y-1.5">
                    <time className="sm:absolute left-0 translate-y-0.5 inline-flex items-center justify-center text-xs font-semibold uppercase w-20 h-6 mb-3 sm:mb-0 text-emerald-600 bg-emerald-100 rounded-full">
                      {data.achievements.s3.year}
                    </time>
                    <div className="text-xl font-bold text-slate-900">
                      {data.achievements.s3.organization}
                    </div>
                  </div>

                  <div className="text-slate-500">
                    {data.achievements.s3.desc}
                  </div>
                </div>

                <div className="relative pl-8 sm:pl-32 py-6 group">
                  <div className="font-medium text-indigo-500 mb-1 sm:mb-0">
                    {data.achievements.s4.title}
                  </div>

                  <div className="flex flex-col sm:flex-row items-start mb-1 group-last:before:hidden before:absolute before:left-2 sm:before:left-0 before:h-full before:px-px before:bg-slate-300 sm:before:ml-[6.5rem] before:self-start before:-translate-x-1/2 before:translate-y-3 after:absolute after:left-2 sm:after:left-0 after:w-2 after:h-2 after:bg-indigo-600 after:border-4 after:box-content after:border-slate-50 after:rounded-full sm:after:ml-[6.5rem] after:-translate-x-1/2 after:translate-y-1.5">
                    <time className="sm:absolute left-0 translate-y-0.5 inline-flex items-center justify-center text-xs font-semibold uppercase w-20 h-6 mb-3 sm:mb-0 text-emerald-600 bg-emerald-100 rounded-full">
                      {data.achievements.s4.year}
                    </time>
                    <div className="text-xl font-bold text-slate-900">
                      {data.achievements.s4.organization}
                    </div>
                  </div>

                  <div className="text-slate-500">
                    {data.achievements.s4.desc}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/*Footer section */}
    </div>
  );
}
