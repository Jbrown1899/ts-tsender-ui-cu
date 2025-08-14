// components/Header.tsx
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { FaGithub } from "react-icons/fa";
import Image from "next/image";

export default function Header(): JSX.Element {
  return (
    <header className="flex items-center justify-between px-4 py-3 border-b">
      {/* Left: GitHub icon */}
      <a
        href="https://github.com/Jbrown1899"
        target="_blank"
        rel="noopener noreferrer"
        className="text-gray-700 hover:text-black"
      >
        <FaGithub size={24} />
      </a>

      {/* Center: Title (or logo if you want to swap) */}
      <h1 className="text-lg font-bold">tsender</h1>
      {/* Example if you want a logo instead:
      <Image src="/logo.png" alt="tsender" width={100} height={30} />
      */}

      {/* Right: Wallet Connect */}
      <ConnectButton />
    </header>
  );
}