import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-deep py-10 text-[.95rem] text-[#b9d3df]">
      <div className="wrap flex flex-wrap items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-3 font-head text-lg font-bold text-white no-underline">
          <Image src="/images/adfvars.png" alt="" width={34} height={34} className="h-[34px] w-auto" />
          Synertec OPC
        </a>
        <span>&copy; {new Date().getFullYear()} Synertec OPC. All rights reserved.</span>
        <a href="mailto:info@synertecph.com" className="no-underline hover:text-mint">info@synertecph.com</a>
      </div>
    </footer>
  );
}
