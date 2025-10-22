import data from "../../portfolioData.json";

export default function Home() {
  return (
    <>
      <header className="min-h-screen bg-slate-400">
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
          <div className="lg:flex hidden items-center space-x-3 py-3 px-6 bg-indigo-600 text-white rounded-lg  transition-all duration-400 transform hover:scale-105 cursor-pointer hover:shadow-lg">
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
          </div>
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
                <button className="text-lg text-md ">Resume</button>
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
      <div className="flex justify-between bg-slate-300">
        <div className="p-4 flex-2 rounded-lg shadow-lg overflow-hidden max-w-lg w-full m-8">
          <h1 className="lg:text-2xl font-bold">About Me</h1>
          <br />
          <p className="text-gray-600 text-md mb-4">{data.about.intro}</p>
        </div>
        <div className="p-4 flex-2 rounded-lg shadow-lg overflow-hidden max-w-lg w-full m-8">
          <h2 className="lg:text-2xl font-bold">Years of Experience</h2>
          <div className="lg:text-4xl font-bold mx-3 my-2">
            {data.about.yoe}
          </div>
          <br />
          <h2 className="lg:text-2xl font-bold">Total Projects Involved In</h2>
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

      {/*Project Details*/}
      
      <div className="container mx-auto bg-gray-100 p-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/*Card -1*/}
          <div className="bg-white p-6 rounded-lg shadow-lg relative bg-transparent">
            <div className="flex justify-end">
              <a href="#" className="text-red-500 font-bold mb-4">
                Read Article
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
          <div className="bg-white p-6 rounded-lg shadow-lg relative bg-transparent">
            <div className="flex justify-end">
              <a href="#" className="text-red-500 font-bold mb-4">
                Read Article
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
        </div>
      </div>
    </>
  );
}
