import About from "./components/about";
import Experience from "./components/experience";

export default function Home() {
  return (
    <div className="flex justify-center">
      <div className="w-full max-w-3xl flex flex-col">
        <div className="pt-10">
          <About />
        </div>
        <div className="pt-10">
          <h1 className="text-2xl">Projects</h1>
          <About />
        </div>
        <div className="pt-10">
          <h1 className="text-2xl">Experience</h1>
          <Experience />
        </div>
      </div>
    </div>
  );
}
