import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div>
      <h1>
        <Image
          src="/img/logo.png"
          alt="Little Lemon Logo"
          width={100}
          height={100}
          className="rounded-full"
          
          />
        Little Lemon</h1>
      <Button>Click me</Button>
    </div>
  );
}
