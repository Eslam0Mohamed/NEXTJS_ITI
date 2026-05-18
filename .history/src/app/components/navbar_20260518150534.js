import Link from "next/link";
import { signOut } from "../auth";

export default function Navbar() {
  async function SIGNOUT() {
    "use server";
    await signOut({ redirectTo: "/" });
  }
  return (
    <nav className="bg-black text-white p-4 flex gap-4">
      <Link href="/">Home</Link>
      <Link href="/about">About Us</Link>
      <Link href="/contact">Contact Us</Link>
      <Link href="/login">Login</Link>
      <Link href="/users">Users</Link>
      {/* <Link href="/task2">Task2</Link> */}
      <form action={SIGNOUT}>
        <button className="btn btn-danger">SignOut</button>
      </form>
    </nav>
  );
}
