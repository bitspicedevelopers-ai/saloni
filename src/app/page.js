"use client"
import custom from './custom.module.css'
import other from './other.module.css'
import outside from '@/style/outside.module.css'
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1 className={custom.main}>Fetch Data with Api in client Components</h1>
      <h1 className={other.main}>Fetch Data with Api in client Components</h1>
      <h1 className={outside.main}>Fetch Data with Api in client Components</h1>
     <h1 style={{ fontFamily: "Playwrite NZ Basic", fontWeight: 100 }}>
  font with link tag
</h1>


      {/* <Image 
        src="/vercel.svg"
        alt="Profile Image"
        width={200}
        height={200}
      /> */}
     <Image 
  src="https://cdn.twocontinents.com/hfpqy_V7_B_IMG_Dubai_UAE_1200x800_e1936b3330.jpg"
  alt="Dubai Image"
  width={900}
  height={500}
/>
      <Link href="/productlist">Go to Product List</Link>
    </main>
  );
}
