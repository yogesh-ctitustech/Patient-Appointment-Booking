import React from 'react'
import Breadcrumb from '../Breadcrumb/Breadcrumb';

const PageTitle = (props) => {
    const{title, subtitle}=props ||{};
  return (
    <>{/* Page Section */}
      <div className="py-16 bg-[#001740] shadow px-4 sm:px-10">
        <div className="container mx-auto text-center">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-white text-2xl md:text-3xl font-bold leading-relaxed">
              {title}
            </h2>
            <div className="mt-6 max-w-2xl mx-auto">
              <p className="leading-relaxed text-white">
               {subtitle}
              </p>
            </div>
          </div>
           
        </div>
      </div>
         <Breadcrumb title={title} />
      </>
  )
}

export default PageTitle