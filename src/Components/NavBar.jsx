import React from 'react'
import { Link } from 'react-router-dom';
import { HomeIcon, ShoppingBag } from "lucide-react";

export default function NavBar() {
  return (
    <nav className="flex justify-between bg-black text-white p-4">
      <h2 className=" text-2xl">Logo</h2>
      <ul className=" flex gap-2.5">
        <li>
          <Link to={"/"}>
            <span className='flex gap-2'>
              <HomeIcon />
              Home
            </span>
          </Link>
        </li>
        <li>
          <Link to={"/products"}>
            <span className='flex gap-2'>
              <ShoppingBag />
              Products
            </span>
          </Link>
        </li>
      </ul>
    </nav>
  );
}

