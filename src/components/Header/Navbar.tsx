import Link from "next/link";

export default function NavBar() {
  return (
    <nav className=" flex justify-between items-center xl:px-28 px-8 py-4 sticky top-0 z-50 text-white">
      <h1 className="logo text-2xl">
        <Link href={'/'}>
        ZAHEER
        </Link>
        </h1>
    </nav>
  );
}
