
import React from 'react'

export default function About() {
  return (
      <div className="py-16 bg-white">
          <div className="container m-auto px-6 text-gray-600 md:px-12 xl:px-6">
              <div className="space-y-6 md:space-y-0 md:flex md:gap-6 lg:items-center lg:gap-12">
                  <div className="md:5/12 lg:w-5/12">
                      <img
                          src="onizuka.jpg"
                          alt="image"
                      />
                  </div>
                  <div className="md:7/12 lg:w-6/12">
                      <h2 className="text-2xl text-gray-900 font-bold md:text-4xl">
                          React development is carried out by passionate developers
                      </h2>
                      <p className="mt-6 text-gray-600">
                        React developers are software developers who specialize in building user interfaces and front-end applications using the React JavaScript library. They focus on creating reusable components, managing application state, and ensuring fast and responsive user experiences.

A React developer works with JavaScript (ES6+), JSX, React hooks, and often tools like Vite/Webpack, Git, and npm. They also collaborate with designers and backend developers to integrate APIs, handle data flow, and optimize performance.

React developers are in high demand due to React’s wide adoption for building modern, scalable web applications.
                      </p>
                      <p className="mt-4 text-gray-600">
                 React developers build user interfaces using the React library, focusing on reusable components, state management, and responsive web applications.
                      </p>
                  </div>
              </div>
          </div>
      </div>
  );
}
