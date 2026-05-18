import React from "react";
import { signIn } from "../auth";
export const metadata = {
  title: 'login',
  description: 'Users from old API',
}




export default function Login() {
  async function LOGIN(){
    "use server"
    await signIn("google",{redirectTo:"/users"})
  }

  return (
    <>
    <div className="p-5">
      <h1 className="text-3xl">Login Page</h1>
    </div>
     <form action={LOGIN}>
     <button className="btn btn-success">signIn</button>
  </form>
    </>
  );
}