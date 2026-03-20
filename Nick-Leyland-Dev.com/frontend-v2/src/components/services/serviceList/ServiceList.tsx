/* Library Imports */
//React
import React from "react";

/* Stylesheet Imports */
import styles from "./ServiceList.module.scss";

/* Image Imports */

/* Component Imports */
import Image from "next/image";
import Link from "next/link";

/* Module Imports */

/* Component Interfaces */
interface Props {}

/* Component */
const ServiceList: React.FC<Props> = () => {
  /* State Variables */
  /* End State Variables */

  /* Render Variables */
  /* End Render Variables */

  /* Functions */
  /* End Functions */

  /* Effects */
  /* End Effects */

  /* Component Return Statement */
  return (
    <div className={`${styles.ServiceList} darkGrayOverlay`}>
      <div className={styles.serviceBox}>
        <div className={styles.imageBox}>
          <Image
            src={"/code.svg"}
            alt={""}
            width={75}
            height={75}
            className={styles.serviceImage}
          />
        </div>
        <div className={styles.serviceText}>
          <h2 className="primary text-3xl light">Full Stack Web Development</h2>
          <p className="light">
            I provide full-stack web development services tailored to your
            business's needs, utilizing a wide range of modern tools and
            frameworks. Whether it's building from scratch or integrating with
            existing systems, I ensure your web applications are scalable,
            efficient, and aligned with your goals.
          </p>
          <Link href={""} className={styles.serviceButton}>
            Learn More
          </Link>
        </div>
      </div>
      <div className={styles.serviceBox}>
        <div className={`${styles.serviceText}`}>
          <h2 className="primary text-3xl light">Ecommerce Consulting</h2>
          <p></p>
          <Link href={""} className={styles.serviceButton}>
            Learn More
          </Link>
        </div>
        <div className={styles.imageBox}>
          <Image
            src={"/code.svg"}
            alt={""}
            width={75}
            height={75}
            className={styles.serviceImage}
          />
        </div>
      </div>
      <div className={styles.serviceBox}>
        <div className={styles.imageBox}>
          <Image
            src={"/code.svg"}
            alt={""}
            width={75}
            height={75}
            className={styles.serviceImage}
          />
        </div>
        <div className={`${styles.serviceText}`}>
          <h2 className="primary text-3xl light">System Administration</h2>
          <p></p>
          <Link href={""} className={styles.serviceButton}>
            Learn More
          </Link>
        </div>
      </div>
    </div>
  );
};

/* Export Statement */
export default ServiceList;
