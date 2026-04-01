import React from 'react'
import CardNav from './CardNav';
import { href } from 'react-router';
import { Download } from 'lucide-react';


const Header = () => {
  const items = [
    {
      label: "About",
      bgColor: "#0D0716",
      textColor: "#fff",
      links: [
        { label: "About Me", ariaLabel: "About me", href: "/" },
        { label: "Education", ariaLabel: "Education", href: "/education" },
        { label: "Download Resume", ariaLabel: "Download Resume", href: "/ManasResume.pdf", download: true }
      ]
    },
    {
      label: "Projects",
      bgColor: "#170D27",
      textColor: "#fff",
      links: [
        { label: "VideoDN!", ariaLabel: "Featured Projects", href:"https://video-dn.vercel.app/" },
        { label: "WeatherApp", ariaLabel: "Weather App", href: "https://weather-app-lac-ten-13.vercel.app/" },
        { label: "Portfolio", ariaLabel: "Portfolio", href: "/portfolio" },
        { label: "BookHawk", ariaLabel: "BookHawk", href: "/bookhawk" }
      ]
    },
    {
      label: "Contact",
      bgColor: "#271E37",
      textColor: "#fff",
      links: [
        { label: "Email", ariaLabel: "Email us", href: "mailto:manaskumar1400@gmail.com" },
        { label: "Twitter", ariaLabel: "Twitter", href: "https://x.com/manas_058" },
        { label: "LinkedIn", ariaLabel: "LinkedIn", href: "https://www.linkedin.com/in/manas1538/" },
        { label: "WhatsApp", ariaLabel: "WhatsApp", href: "https://wa.me/918920124846" }

      ]
    }
  ];
  return (
    <>
      <CardNav
        items={items}
        baseColor="#fff"
        menuColor="#000"
        buttonBgColor="#111"
        buttonTextColor="#fff"
        ease="power3.out"
        theme="light"
      />

    </>)
}

export default Header