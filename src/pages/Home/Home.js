import React from "react";

const Home = (props) => {
  return (
    <>
      {/*  Hero Section */}
      <div className="xl:min-h-[500px] bg-[#001740] shadow px-4 sm:px-10 py-10">
        <div className="grid xl:grid-cols-2 justify-center items-center gap-10">
          <div>
            <div className="max-w-3xl max-xl:mx-auto max-xl:text-center">
              <p className="mb-2 font-semibold text-yellow-300">
                <span className="rotate-90 inline-block mr-2">|</span> ALL IN
                ONE MEETING SCHEDULER
              </p>
              <h1 className="md:text-5xl text-4xl text-white font-bold md:!leading-[55px]">
                Schedule meetings effortlessly
              </h1>
              <p className="text-base text-gray-300 leading-relaxed mt-6">
                Eliminate back-and-forth emails with our intelligent scheduling
                platform. Share your availability, let clients book instantly,
                and connect with automatic calendar integration. Streamline your
                workflow and focus on what matters most - your meetings, not
                managing them.
              </p>
            </div>

            <section className="mt-12">
              <div className="container mx-auto">
                <div className="grid min-[450px]:grid-cols-2 md:grid-cols-3 gap-8 text-center">
                  <div>
                    <h3 className="text-3xl font-semibold text-white">3M+</h3>
                    <p className="mt-3 text-blue-500 font-medium text-base">
                      Meetings Scheduled
                    </p>
                  </div>
                  <div>
                    <h3 className="text-3xl font-semibold text-white">50K+</h3>
                    <p className="mt-3 text-blue-500 font-medium text-base">
                      Active Users
                    </p>
                  </div>
                  <div>
                    <h3 className="text-3xl font-semibold text-white">99.9%</h3>
                    <p className="mt-3 text-blue-500 font-medium text-base">
                      Uptime
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <div className="xl:aspect-[350/251]">
            <img
              src="https://readymadeui.com/images/meeting-img.webp"
              alt="banner img"
              className="w-full h-full object-contain max-xl:object-top"
            />
          </div>
        </div>
      </div>
      
      {/* Features Section */}
      <div
        id="features"
        className="md:mt-0 py-16 bg-gradient-to-t from-gray-200 via-gray-50 to-gray-200 px-4 sm:px-10"
      >
        <div className="container mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <p className="text-blue-600 font-semibold mb-2">
              POWERFUL FEATURES
            </p>
            <h2 className="text-2xl md:text-3xl font-bold leading-relaxed">
              Everything you need to schedule with confidence
            </h2>
            <div className="max-w-2xl mx-auto mt-6">
              <p className="leading-relaxed">
                Our comprehensive platform offers all the tools you need to
                streamline your scheduling process and boost productivity.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6 text-blue-600 fill-current"
                  viewBox="0 0 682.667 682.667"
                >
                  <defs>
                    <clipPath id="a" clipPathUnits="userSpaceOnUse">
                      <path d="M0 512h512V0H0Z" data-original="#000000" />
                    </clipPath>
                  </defs>
                  <g
                    clipPath="url(#a)"
                    transform="matrix(1.33333 0 0 -1.33333 0 682.667)"
                  >
                    <path
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeMiterlimit="10"
                      strokeWidth="40"
                      d="M236.333 118h39.333m78.895 0h39.333m-275.561 0h39.333m78.667 118h39.333m78.895 0h39.333m-275.561 0h39.333M20 334.667h472.227M98.894 20h314.439c43.572 0 78.894 35.322 78.894 78.895v274.877c0 43.572-35.322 78.895-78.894 78.895H98.894C55.322 452.667 20 417.344 20 373.772V98.895C20 55.322 55.322 20 98.894 20zm275.333 373.667V492M138 393.667V492"
                      data-original="#000000"
                    />
                  </g>
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">
                Calendar Integration
              </h3>
              <p className="leading-relaxed">
                Seamlessly sync with Google, Outlook, Apple, and other calendar
                platforms to prevent double-booking.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6 fill-blue-600"
                  viewBox="0 0 64 64"
                >
                  <path
                    d="M32 63.5A31.5 31.5 0 1 1 63.5 32a2.1 2.1 0 0 1-4.2 0A27.3 27.3 0 1 0 32 59.3a2.1 2.1 0 0 1 0 4.2z"
                    data-original="#000000"
                  />
                  <path
                    d="M56.15 19.4H7.85a2.1 2.1 0 0 1 0-4.2h48.3a2.1 2.1 0 0 1 0 4.2zM32 34.1H2.6a2.1 2.1 0 0 1 0-4.2H32a2.1 2.1 0 0 1 0 4.2zm-6.3 14.7H7.85a2.1 2.1 0 0 1 0-4.2H25.7a2.1 2.1 0 0 1 0 4.2z"
                    data-original="#000000"
                  />
                  <path
                    d="M32 63.5c-8.832 0-15.75-13.837-15.75-31.5S23.168.5 32 .5c7.59 0 13.935 10.275 15.426 24.99a2.1 2.1 0 0 1-4.18.42C42.022 13.82 37.186 4.7 32 4.7c-5.46 0-11.55 11.212-11.55 27.3S26.54 59.3 32 59.3a2.1 2.1 0 0 1 0 4.2z"
                    data-original="#000000"
                  />
                  <path
                    d="M46.7 63.5a16.8 16.8 0 1 1 16.8-16.8 16.82 16.82 0 0 1-16.8 16.8zm0-29.4a12.6 12.6 0 1 0 12.6 12.6 12.614 12.614 0 0 0-12.6-12.6z"
                    data-original="#000000"
                  />
                  <path
                    d="M43.55 51.95a2.1 2.1 0 0 1-1.485-3.585l2.535-2.534V38.3a2.1 2.1 0 0 1 4.2 0v8.4a2.1 2.1 0 0 1-.615 1.485l-3.15 3.15a2.092 2.092 0 0 1-1.485.615z"
                    data-original="#000000"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">
                Time Zone Intelligence
              </h3>
              <p className="leading-relaxed">
                Automatically detect and adjust to client time zones to avoid
                scheduling confusion.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6 fill-blue-600"
                  fillRule="evenodd"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M21.99 7.68v8.64a1.352 1.352 0 0 1-1.35 1.35H3.36a1.352 1.352 0 0 1-1.35-1.35V4.44a1.352 1.352 0 0 1 1.35-1.35h8.1a.81.81 0 0 0 0-1.62h-8.1c-.787 0-1.543.313-2.1.87a2.975 2.975 0 0 0-.87 2.1v11.88c0 .787.313 1.543.87 2.1a2.975 2.975 0 0 0 2.1.87h17.28c.787 0 1.543-.313 2.1-.87a2.975 2.975 0 0 0 .87-2.1V7.68a.81.81 0 0 0-1.62 0z"
                    data-original="#000000"
                  />
                  <path
                    d="M20.91 4.44V2.28c0-.501-.199-.982-.554-1.336A1.886 1.886 0 0 0 19.02.39H14.7c-.501 0-.982.199-1.336.554a1.886 1.886 0 0 0-.554 1.336v2.16c0 .501.199.982.554 1.336.354.355.835.554 1.336.554h4.32c.501 0 .982-.199 1.336-.554.355-.354.554-.835.554-1.336zm-1.62 0a.27.27 0 0 1-.27.27H14.7a.27.27 0 0 1-.27-.27V2.28a.27.27 0 0 1 .27-.27h4.32a.27.27 0 0 1 .27.27z"
                    data-original="#000000"
                  />
                  <path
                    d="M23.61 4.722V1.998A1.352 1.352 0 0 0 21.759.744l-1.96.784a.81.81 0 0 0-.509.752v2.16a.81.81 0 0 0 .509.752l1.96.784a1.352 1.352 0 0 0 1.851-1.254zm-1.62-2.325v1.926l-1.08-.432V2.83zm-6.342 15.827a.81.81 0 0 0-.768-.554H9.12a.81.81 0 0 0-.768.554l-1.441 4.32a.812.812 0 0 0 .769 1.066h8.64a.81.81 0 0 0 .769-1.066zm-1.352 1.066.9 2.7H8.804l.9-2.7z"
                    data-original="#000000"
                  />
                  <path
                    d="M6.06 23.61h11.88a.81.81 0 0 0 0-1.62H6.06a.81.81 0 0 0 0 1.62zm9.45-9.475c0-.714-.404-1.41-1.188-1.945-.89-.607-2.322-1.025-3.942-1.025s-3.052.418-3.942 1.025c-.784.535-1.188 1.231-1.188 1.945v.659a1.239 1.239 0 0 0 1.242 1.242h7.776a1.24 1.24 0 0 0 1.242-1.242zm-1.62.281H6.87v-.28c0-.243.214-.426.48-.608.682-.464 1.79-.743 3.03-.743s2.348.279 3.03.743c.266.182.48.365.48.607z"
                    data-original="#000000"
                  />
                  <path
                    d="M10.38 5.997a2.971 2.971 0 1 0 2.97 2.97 2.972 2.972 0 0 0-2.97-2.97zm0 1.62a1.351 1.351 0 0 1 0 2.7 1.35 1.35 0 0 1 0-2.7z"
                    data-original="#000000"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">
                Video Meeting Links
              </h3>
              <p className="leading-relaxed">
                Auto-generate Zoom, Teams, or Google Meet links for each
                scheduled meeting.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6 fill-blue-600"
                  viewBox="0 0 371.263 371.263"
                >
                  <path
                    d="M305.402 234.794v-70.54c0-52.396-33.533-98.085-79.702-115.151.539-2.695.838-5.449.838-8.204C226.539 18.324 208.215 0 185.64 0s-40.899 18.324-40.899 40.899c0 2.695.299 5.389.778 7.964-15.868 5.629-30.539 14.551-43.054 26.647-23.593 22.755-36.587 53.354-36.587 86.169v73.115c0 2.575-2.096 4.731-4.731 4.731-22.096 0-40.959 16.647-42.995 37.845-1.138 11.797 2.755 23.533 10.719 32.276 7.904 8.683 19.222 13.713 31.018 13.713h72.217c2.994 26.887 25.869 47.905 53.534 47.905s50.54-21.018 53.534-47.905h72.217c11.797 0 23.114-5.03 31.018-13.713 7.904-8.743 11.797-20.479 10.719-32.276-2.036-21.198-20.958-37.845-42.995-37.845a4.704 4.704 0 0 1-4.731-4.731zM185.64 23.952c9.341 0 16.946 7.605 16.946 16.946 0 .778-.12 1.497-.24 2.275-4.072-.599-8.204-1.018-12.336-1.138-7.126-.24-14.132.24-21.078 1.198-.12-.778-.24-1.497-.24-2.275.002-9.401 7.607-17.006 16.948-17.006zm0 323.358c-14.431 0-26.527-10.3-29.342-23.952h58.683c-2.813 13.653-14.909 23.952-29.341 23.952zm143.655-67.665c.479 5.15-1.138 10.12-4.551 13.892-3.533 3.773-8.204 5.868-13.353 5.868H59.89c-5.15 0-9.82-2.096-13.294-5.868-3.473-3.772-5.09-8.743-4.611-13.892.838-9.042 9.282-16.168 19.162-16.168 15.809 0 28.683-12.874 28.683-28.683v-73.115c0-26.228 10.419-50.719 29.282-68.923 18.024-17.425 41.498-26.887 66.528-26.887 1.198 0 2.335 0 3.533.06 50.839 1.796 92.277 45.929 92.277 98.325v70.54c0 15.809 12.874 28.683 28.683 28.683 9.88 0 18.264 7.126 19.162 16.168z"
                    data-original="#000000"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">Smart Reminders</h3>
              <p className="leading-relaxed">
                Automated email and SMS reminders to reduce no-shows by up to
                80%.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6 fill-blue-600"
                  viewBox="0 0 512 512"
                >
                  <path
                    d="M437 268.152h-50.118c-6.821 0-13.425.932-19.71 2.646-12.398-24.372-37.71-41.118-66.877-41.118h-88.59c-29.167 0-54.479 16.746-66.877 41.118a74.798 74.798 0 0 0-19.71-2.646H75c-41.355 0-75 33.645-75 75v80.118c0 24.813 20.187 45 45 45h422c24.813 0 45-20.187 45-45v-80.118c0-41.355-33.645-75-75-75zm-300.295 36.53v133.589H45c-8.271 0-15-6.729-15-15v-80.118c0-24.813 20.187-45 45-45h50.118c4.072 0 8.015.553 11.769 1.572a75.372 75.372 0 0 0-.182 4.957zm208.59 133.589h-178.59v-133.59c0-24.813 20.187-45 45-45h88.59c24.813 0 45 20.187 45 45v133.59zm136.705-15c0 8.271-6.729 15-15 15h-91.705v-133.59a75.32 75.32 0 0 0-.182-4.957 44.899 44.899 0 0 1 11.769-1.572H437c24.813 0 45 20.187 45 45v80.119z"
                    data-original="#000000"
                  />
                  <path
                    d="M100.06 126.504c-36.749 0-66.646 29.897-66.646 66.646-.001 36.749 29.897 66.646 66.646 66.646 36.748 0 66.646-29.897 66.646-66.646s-29.897-66.646-66.646-66.646zm-.001 103.292c-20.207 0-36.646-16.439-36.646-36.646s16.439-36.646 36.646-36.646 36.646 16.439 36.646 36.646-16.439 36.646-36.646 36.646zM256 43.729c-49.096 0-89.038 39.942-89.038 89.038s39.942 89.038 89.038 89.038 89.038-39.942 89.038-89.038c0-49.095-39.942-89.038-89.038-89.038zm0 148.076c-32.554 0-59.038-26.484-59.038-59.038 0-32.553 26.484-59.038 59.038-59.038s59.038 26.484 59.038 59.038c0 32.554-26.484 59.038-59.038 59.038zm155.94-65.301c-36.748 0-66.646 29.897-66.646 66.646.001 36.749 29.898 66.646 66.646 66.646 36.749 0 66.646-29.897 66.646-66.646s-29.897-66.646-66.646-66.646zm0 103.292c-20.206 0-36.646-16.439-36.646-36.646.001-20.207 16.44-36.646 36.646-36.646 20.207 0 36.646 16.439 36.646 36.646s-16.439 36.646-36.646 36.646z"
                    data-original="#000000"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">Group Scheduling</h3>
              <p className="leading-relaxed">
                Find the perfect time for multiple participants with our
                intelligent scheduling algorithm.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6 fill-blue-600"
                  viewBox="0 0 512 512"
                >
                  <path
                    d="M30 256C30 131.383 131.383 30 256 30c46.867 0 91.563 14.211 129.196 40.587h-29.074c-8.284 0-15 6.716-15 15s6.716 15 15 15h70.292c8.284 0 15-6.716 15-15V15.295c0-8.284-6.716-15-15-15s-15 6.716-15 15v37.339C366.987 18.499 312.91 0 256 0 187.62 0 123.333 26.629 74.98 74.98 26.629 123.333 0 187.62 0 256c0 44.921 11.871 89.182 34.33 127.998 2.78 4.806 7.818 7.49 12.997 7.49 2.55 0 5.134-.651 7.499-2.019 7.17-4.149 9.619-13.325 5.471-20.496C40.477 334.718 30 295.652 30 256zm447.67-127.998c-4.15-7.171-13.328-9.619-20.496-5.47-7.17 4.149-9.619 13.325-5.471 20.496C471.523 177.281 482 216.346 482 256c0 124.617-101.383 226-226 226-46.863 0-91.551-14.215-129.18-40.587h29.058c8.284 0 15-6.716 15-15s-6.716-15-15-15H85.587c-8.284 0-15 6.716-15 15v70.292c0 8.284 6.716 15 15 15s15-6.716 15-15v-37.376C145.013 493.475 199.083 512 256 512c68.38 0 132.667-26.629 181.02-74.98C485.371 388.667 512 324.38 512 256c0-44.923-11.871-89.184-34.33-127.998z"
                    data-original="#000000"
                  />
                  <path
                    d="M384.413 217.203a14.994 14.994 0 0 0-1.499-11.382l-20-34.641c-4.142-7.174-13.315-9.632-20.49-5.49l-13.602 7.853a108.886 108.886 0 0 0-37.821-21.856V136c0-8.284-6.716-15-15-15h-40c-8.284 0-15 6.716-15 15v15.686a108.89 108.89 0 0 0-37.822 21.856l-13.601-7.853c-7.174-4.144-16.349-1.685-20.49 5.49l-20 34.641c-4.142 7.174-1.684 16.348 5.49 20.49l13.598 7.851c-1.446 7.163-2.176 14.47-2.176 21.838s.729 14.676 2.176 21.838l-13.598 7.851c-7.174 4.142-9.632 13.316-5.49 20.49l20 34.641c4.142 7.175 13.315 9.633 20.49 5.49l13.601-7.853a108.865 108.865 0 0 0 37.822 21.856V376c0 8.284 6.716 15 15 15h40c8.284 0 15-6.716 15-15v-15.686a108.886 108.886 0 0 0 37.821-21.856l13.602 7.853c7.174 4.142 16.348 1.683 20.49-5.49l20-34.641a15.003 15.003 0 0 0 1.499-11.382 14.994 14.994 0 0 0-6.989-9.108l-13.599-7.852C365.271 270.676 366 263.369 366 256s-.729-14.676-2.175-21.838l13.599-7.852a14.995 14.995 0 0 0 6.989-9.107zM256 296c-22.091 0-40-17.909-40-40s17.909-40 40-40 40 17.909 40 40-17.909 40-40 40z"
                    data-original="#000000"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">
                Custom Integrations
              </h3>
              <p className="leading-relaxed">
                Connect with your favorite tools via Zapier, our API, or native
                integrations.
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {/* How It Works Section */}
      <div id="how-it-works" className="md:mt-28 mt-16 px-4 sm:px-10">
        <div className="container mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <p className="text-blue-600 font-semibold mb-2">SIMPLE PROCESS</p>
            <h2 className="text-2xl md:text-3xl font-bold leading-relaxed">
              How It Works
            </h2>
            <div className="max-w-2xl mx-auto mt-6">
              <p className="leading-relaxed">
                Our intuitive platform makes scheduling meetings as simple as
                1-2-3.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
            <div className="text-center">
              <div className="w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">
                1
              </div>
              <h3 className="text-lg font-semibold mb-2">
                Create Your Schedule
              </h3>
              <p className="leading-relaxed">
                Define your availability, meeting types, and durations. Sync
                with your existing calendars to prevent double-booking.
              </p>
            </div>

            <div className="text-center">
              <div className="w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">
                2
              </div>
              <h3 className="text-lg font-semibold mb-2">Share Your Link</h3>
              <p className="leading-relaxed">
                Send your personalized booking link via email, embed it on your
                website, or add it to your social profiles.
              </p>
            </div>

            <div className="text-center">
              <div className="w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">
                3
              </div>
              <h3 className="text-lg font-semibold mb-2">
                Meet with Confidence
              </h3>
              <p className="leading-relaxed">
                Clients book available slots, receive automatic confirmations,
                and both parties get reminders before meetings.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 bg-[#001740] shadow md:mt-28 mt-16 px-4 sm:px-10">
        <div className="container mx-auto text-center">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-white text-2xl md:text-3xl font-bold leading-relaxed">
              Ready to transform your scheduling experience?
            </h2>
            <div className="mt-6 max-w-2xl mx-auto">
              <p className="leading-relaxed text-white">
                Join thousands of professionals who've eliminated scheduling
                headaches with It.
              </p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-12">
            <button className="cursor-pointer bg-white px-6 py-3 rounded-lg hover:bg-gray-100 transition font-medium">
              Start Your Free Trial
            </button>
            <button className="cursor-pointer bg-transparent border border-white text-white px-6 py-3 rounded-lg hover:bg-white hover:text-slate-900 transition font-medium">
              See Demo
            </button>
          </div>
        </div>
      </div>

       {/* Testimonial section */}
      <div className="md:mt-28 mt-16 mb-32 px-4 sm:px-10">
        <div className="container mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <p className="text-blue-600 font-semibold mb-2">CUSTOMER STORIES</p>
            <h2 className="text-2xl md:text-3xl font-bold leading-relaxed">
              What Our Users Say
            </h2>
            <div className="mt-6 max-w-2xl mx-auto">
              <p className="leading-relaxed">
                Don't just take our word for it - hear from professionals who've
                transformed their scheduling workflow.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 max-md:justify-center text-center max-lg:max-w-3xl max-md:max-w-lg mx-auto mt-16">
            <div>
              <div className="flex flex-col items-center">
                <img
                  src="https://readymadeui.com/team-2.webp"
                  className="w-24 h-24 rounded-full border-2 border-blue-600"
                  alt="john doe"
                />
                <div className="mt-6">
                  <h4 className="font-semibold">John Doe</h4>
                </div>
              </div>

              <div className="flex justify-center space-x-1 mt-2.5">
                <svg
                  className="w-4 h-4 fill-blue-600"
                  viewBox="0 0 14 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                </svg>
                <svg
                  className="w-4 h-4 fill-blue-600"
                  viewBox="0 0 14 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                </svg>
                <svg
                  className="w-4 h-4 fill-blue-600"
                  viewBox="0 0 14 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                </svg>
                <svg
                  className="w-4 fill-[#CED5D8]"
                  viewBox="0 0 14 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                </svg>
                <svg
                  className="w-4 fill-[#CED5D8]"
                  viewBox="0 0 14 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                </svg>
              </div>

              <div className="mt-6">
                <p className="leading-relaxed">
                  This service has saved me countless hours of back-and-forth
                  emails. My clients love how easy it is to book a meeting with
                  me.
                </p>
              </div>
            </div>

            <div>
              <div className="flex flex-col items-center">
                <img
                  src="https://readymadeui.com/team-3.webp"
                  className="w-24 h-24 rounded-full border-2 border-blue-600"
                  alt="Mark Adair"
                />
                <div className="mt-6">
                  <h4 className="font-semibold">Mark Adair</h4>
                </div>
              </div>

              <div className="flex justify-center space-x-1 mt-2.5">
                <svg
                  className="w-4 h-4 fill-blue-600"
                  viewBox="0 0 14 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                </svg>
                <svg
                  className="w-4 h-4 fill-blue-600"
                  viewBox="0 0 14 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                </svg>
                <svg
                  className="w-4 h-4 fill-blue-600"
                  viewBox="0 0 14 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                </svg>
                <svg
                  className="w-4 h-4 fill-blue-600"
                  viewBox="0 0 14 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                </svg>
                <svg
                  className="w-4 h-4 fill-blue-600"
                  viewBox="0 0 14 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                </svg>
              </div>

              <div className="mt-6">
                <p className="leading-relaxed">
                  Since implementing this service, my booking rate has increased
                  by 35%. The time zone feature is a game-changer for my
                  international clients.
                </p>
              </div>
            </div>

            <div>
              <div className="flex flex-col items-center">
                <img
                  src="https://readymadeui.com/team-4.webp"
                  className="w-24 h-24 rounded-full border-2 border-blue-600"
                  alt="simon Konecki"
                />
                <div className="mt-6">
                  <h4 className="font-semibold">Simon Konecki</h4>
                </div>
              </div>

              <div className="flex justify-center space-x-1 mt-2.5">
                <svg
                  className="w-4 h-4 fill-blue-600"
                  viewBox="0 0 14 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                </svg>
                <svg
                  className="w-4 h-4 fill-blue-600"
                  viewBox="0 0 14 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                </svg>
                <svg
                  className="w-4 h-4 fill-blue-600"
                  viewBox="0 0 14 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                </svg>
                <svg
                  className="w-4 h-4 fill-blue-600"
                  viewBox="0 0 14 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                </svg>
                <svg
                  className="w-4 fill-[#CED5D8]"
                  viewBox="0 0 14 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                </svg>
              </div>

              <div className="mt-6">
                <p className="leading-relaxed">
                  Our team manages over 200 client meetings per month, and this
                  service has streamlined our entire process. The group
                  scheduling features have been valuable for our organization.
                </p>
              </div>
            </div>

            <div>
              <div className="flex flex-col items-center">
                <img
                  src="https://readymadeui.com/team-5.webp"
                  className="w-24 h-24 rounded-full border-2 border-blue-600"
                  alt="sarah Johnson"
                />
                <div className="mt-6">
                  <h4 className="font-semibold">Sarah Johnson</h4>
                </div>
              </div>

              <div className="flex justify-center space-x-1 mt-2.5">
                <svg
                  className="w-4 h-4 fill-blue-600"
                  viewBox="0 0 14 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                </svg>
                <svg
                  className="w-4 h-4 fill-blue-600"
                  viewBox="0 0 14 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                </svg>
                <svg
                  className="w-4 h-4 fill-blue-600"
                  viewBox="0 0 14 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                </svg>
                <svg
                  className="w-4 h-4 fill-blue-600"
                  viewBox="0 0 14 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                </svg>
                <svg
                  className="w-4 h-4 fill-blue-600"
                  viewBox="0 0 14 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                </svg>
              </div>

              <div className="mt-6">
                <p className="leading-relaxed">
                  It's calendar integration is flawless. As a consultant
                  juggling multiple projects, I can block off focus time while
                  still remaining available for priority clients.
                </p>
              </div>
            </div>

            <div>
              <div className="flex flex-col items-center">
                <img
                  src="https://readymadeui.com/team-6.webp"
                  className="w-24 h-24 rounded-full border-2 border-blue-600"
                  alt="David Chen"
                />
                <div className="mt-6">
                  <h4 className="font-semibold">David Chen</h4>
                </div>
              </div>

              <div className="flex justify-center space-x-1 mt-2.5">
                <svg
                  className="w-4 h-4 fill-blue-600"
                  viewBox="0 0 14 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                </svg>
                <svg
                  className="w-4 h-4 fill-blue-600"
                  viewBox="0 0 14 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                </svg>
                <svg
                  className="w-4 h-4 fill-blue-600"
                  viewBox="0 0 14 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                </svg>
                <svg
                  className="w-4 h-4 fill-blue-600"
                  viewBox="0 0 14 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                </svg>
                <svg
                  className="w-4 fill-[#CED5D8]"
                  viewBox="0 0 14 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                </svg>
              </div>

              <div className="mt-6">
                <p className="leading-relaxed">
                  It's buffer time feature has been a lifesaver for my
                  back-to-back meetings. I've reclaimed at least 5 hours weekly
                  that I used to spend on scheduling.
                </p>
              </div>
            </div>

            <div>
              <div className="flex flex-col items-center">
                <img
                  src="https://readymadeui.com/team-1.webp"
                  className="w-24 h-24 rounded-full border-2 border-blue-600"
                  alt="Elena Rodriguez"
                />
                <div className="mt-6">
                  <h4 className="font-semibold">Elena Rodriguez</h4>
                </div>
              </div>

              <div className="flex justify-center space-x-1 mt-2.5">
                <svg
                  className="w-4 h-4 fill-blue-600"
                  viewBox="0 0 14 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                </svg>
                <svg
                  className="w-4 h-4 fill-blue-600"
                  viewBox="0 0 14 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                </svg>
                <svg
                  className="w-4 h-4 fill-blue-600"
                  viewBox="0 0 14 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                </svg>
                <svg
                  className="w-4 h-4 fill-blue-600"
                  viewBox="0 0 14 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                </svg>
                <svg
                  className="w-4 h-4 fill-blue-600"
                  viewBox="0 0 14 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                </svg>
              </div>

              <div className="mt-6">
                <p className="leading-relaxed">
                  As a therapist, client confidentiality is essential. It's
                  privacy features and seamless HIPAA compliance make it perfect
                  for my practice.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

    </>
  );
};

export default Home;
