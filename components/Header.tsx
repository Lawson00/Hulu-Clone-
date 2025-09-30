import Image from "next/image";
import HeaderItem from "./HeaderItem";
import {
  CheckBadgeIcon,
  HomeIcon,
  SpeakerWaveIcon,
  MagnifyingGlassIcon,
  UserIcon,
  InboxIcon,
} from "@heroicons/react/24/outline";

function Header() {
  return (
    <header className="flex flex-col sm:flex-row m-5 justify-between items-center h-auto">
      <div className="flex flex-grow justify-evenly max-w-2xl">
        <HeaderItem title="HOME" Icon={HomeIcon} />
        <HeaderItem title="TRENDING" Icon={SpeakerWaveIcon} />
        <HeaderItem title="VERIFIED" Icon={CheckBadgeIcon} />
        <HeaderItem title="COLLECTIONS" Icon={InboxIcon} />
        <HeaderItem title="SEARCH" Icon={MagnifyingGlassIcon} />
        <HeaderItem title="ACCOUNT" Icon={UserIcon} />
        {/* <Image
          className="object-contain"
          src="https://links.papareact.com/ua6"
          width={200}
          height={100}
        /> */}
      </div>
      <h1 className="text-5xl font-extrabold cursor-none">hulu</h1>
    </header>
  );
}

export default Header;
