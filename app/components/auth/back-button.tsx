"use client";

import Link from "next/link";
import { Button } from "@/app/components/ui/button";

type BackButtonType = {
  href: string;
  label: string;
};
const BackButton = ({ href, label }: BackButtonType) => {
  return (
    <Button asChild variant={"link"} className="font-medium w-full">
      <Link aria-label={label} href={href}>
        {label}
      </Link>
    </Button>
  );
};

export default BackButton;
