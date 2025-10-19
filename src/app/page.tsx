import data from "../../portfolioData.json";

export default function Home() {
  return (
    <header className="min-h-screen bg-white ">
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
  );
}
