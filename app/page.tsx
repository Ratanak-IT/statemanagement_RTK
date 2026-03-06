import Clear from "@/components/buttonclear";
import Decrement from "@/components/buttonDecrement";
import Increment from "@/components/buttonIncrement";
import Card from "@/components/card";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main>
        <Card/>
        <Increment/>
        <Decrement/>
        <Clear/>
      </main>
    </div>
  );
}
