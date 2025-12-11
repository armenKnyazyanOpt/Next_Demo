'use client';

import Image from "next/image";

const ExploeBtn = () => {
  return (
    <button onClick={() => {console.log('button')}} type="button" id="explore-btn" className="mt-7 mx-5">
        <a href="#event">
            Explore Events
            <Image src="./icons/arrow-down.svg" alt="arrow-down" width={24} height={24}/>
        </a>
    </button>
  )
}

export default ExploeBtn