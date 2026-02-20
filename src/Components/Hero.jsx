import myPic from "../assets/myPic.png";

export default function Hero() {
  return (
    <section className="h-screen pt-24 flex flex-col justify-center items-center text-center px-4">
        <img src={myPic}
         alt="My-Photo"
         className="w-82 h-85 rounded-full mx-auto " />

      <h1 className="text-6xl font-bold mt-6">Hi, I'm Kunal</h1>
      <p className="mt-4 text-gray-400">
        Frontend Developer • React • Tailwind • JavaScript
      </p>
      <div className="mt-6 flex space-x-4">
        <a
          href="#projects"
          className="px-6 py-3 bg-blue-600 rounded hover:bg-blue-700"
        >
          View Projects
        </a>
        <a
          href="/Kunal_mehta_FD.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 bg-blue-600 rounded hover:bg-blue-700"
        >
          View Resume
        </a>
      </div>
    </section>
  );
}
