"use client";

import { signIn } from "next-auth/react";
import { Button } from "@/app/components/ui/button";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
const Socials = () => {
  return (
    <div className="flex flex-col items-center w-full gap-4">
      <Button
        variant={"outline"}
        className="flex gap-4 w-full"
        onClick={() =>
          signIn("Google", {
            redirect: false,
            callbackUrl: "/",
          })
        }
      >
        <p>Signin with Google</p>
        <FcGoogle className="w-5 h-5" />
      </Button>
      <Button
        variant={"outline"}
        className="flex gap-4 w-full"
        onClick={() =>
          signIn("Github", {
            redirect: false,
            callbackUrl: "/",
          })
        }
      >
        <p>Signin with Github</p>
        <FaGithub className="w-5 h-5" />
      </Button>
    </div>
  );
};

export default Socials;
