import { AiFillGithub } from "react-icons/ai";
import { GrLinkedinOption } from "react-icons/gr";
import img from "../../assets/Mina.jpeg";
import { useTypewriter, Cursor } from "react-simple-typewriter";
export default function Home() {
  // eslint-disable-next-line no-unused-vars
  const cvFile = "/Mina-Magdy-FlowCV-Resume-20241202.pdf"; // Correct path to the PDF file in the public directory
  const [text] = useTypewriter({
    words: ["Front-End", "Back-End"],
    loop: {},
    typeSpeed: 100,
    deleteSpeed: 90,
  });
  return (
    <section id="home">
      <div className="flex flex-col lg:flex-row items-center justify-between px-6 lg:px-24 h-screen w-screen">
        <div className="flex-col lg:w-2xl">
          <h5 className="text-cyan-700 text-lg font-bold">Hello I'm </h5>
          <h5 className="text-4xl lg:text-6xl font-bold ">Mina Magdy </h5>
          <p className="mt-3  text-lg">
          <span className="text-cyan-700">
              {text }
              <Cursor cursorStyle="|" />
          </span>
          Developer {" "} 
            
          </p>
          <p className="mt-3 ">
            Crafting sleek, responsive, and high-performance web experiences
            that bring your vision to life. From dynamic user interfaces to
            seamless navigation, I build modern solutions that engage and
            convert. Let&apos;s turn your ideas into reality with clean code and
            cutting-edge design!
          </p>
          <div className="mt-3">
            
          </div>
          {/* <a
            href={cvFile}
            download="Mina-Magdy-FlowCV-Resume-20241202.pdf" // This will set the filename when downloading
            className="mt-5 inline-block bg-cyan-500  px-6 py-3 rounded-md text-lg font-semibold cursor-pointer transition-all duration-300 transform hover:scale-105 hover:bg-cyan-400 text-black"
          >
            Download CV
          </a> */}
        </div>

        {/* Image Section */}
        <div className="w-full mb-40 md:mb-0  lg:w-1/2 flex justify-center items-center mt-6 lg:mt-0">
          <img
            src={img}
            alt="Mina Magdy"
            className="rounded-lg shadow-xl  object-cover w-full mb-10 md:mb-0 h-96 max-w-md"
          />
        </div>
      </div>
    </section>
  );
}