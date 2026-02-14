import React from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';

gsap.registerPlugin(ScrollTrigger);
const App = () => {
  return (
    <h1 className='text-3xl text-pink'>welcome to gta landing page</h1>
  )
}

export default App