/* Library Imports */
//React
import React, { useState } from "react";

/* Stylesheet Imports */

/* Image Imports */

/* Component Imports */
import Navbar from "@/components/navbar/Navbar";
import ServiceList from "@/components/services/serviceList/ServiceList";

/* Module Imports */

/* Component Interfaces */
interface Props {}

/* Component */
const Services: React.FC<Props> = () => {
  /* State Variables */
  const [showMenu, setShowMenu] = useState(false);
  /* End State Variables */

  /* Render Variables */
  /* End Render Variables */

  /* Functions */
  /* End Functions */

  /* Effects */
  /* End Effects */

  /* Component Return Statement */
  return (
    <div className="Services imagePage">
      {/* Header Start */}
      <header>
        <Navbar showMenu={showMenu} setter={setShowMenu} />
      </header>
      {/* Header End */}
      {/* Content Start */}
      <div className="mainContent">
        <ServiceList />
      </div>
      {/* Content End */}
      {/* Footer Start */}
      {/* <Footer /> */}
      {/* Footer End */}
    </div>
  );
};

/* Export Statement */
export default Services;
