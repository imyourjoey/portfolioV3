import ArrowTopRightOnSquareIcon from "./icons/ArrowTopRightOnSquareIcon";
import WhatsAppIcon from "./icons/WhatsappIcon";
import EmailIcon from "./icons/EmailIcon";
import ResumeIcon from "./icons/ResumeIcon";
import LinkedInIcon from "./icons/LinkedinIcon";
import LogoCarousel from "./LogoCarousel";

function App() {
  return (
    <>
      <div className="max-w-[700px] md:mx-auto mx-5">
        <div className="mt-6 sm:mt-16">
          <img
            src="propic.jpeg"
            alt="Joey Profile Pic"
            className="w-[100px] h-[100px] rounded-full mb-6 border-2"
          />

          <h2 className="text-[1.375rem] font-semibold mb-6">
            I'm Joey, a fullstack developer.
          </h2>
        </div>

        <p className="text-[0.813rem] md:text-[0.938rem] leading-[1.6em] text-[#434A54]">
          I'm a fresh Computer Science graduate with a passion for software
          engineering, cybersecurity, and AI. I'm seeking opportunities in
          Singapore and Malaysia to grow and contribute. With resilience,
          attention to detail, and a strong desire to learn, I'm ready to make
          an impact. Let's connect!
        </p>

        <h6 className="mt-12 text-[#9CA3AF] font-semibold text-[0.875rem] mb-4">
          Contact Me
        </h6>
        <div className="flex gap-x-3 gap-y-3 flex-wrap">
          <a
            href="https://drive.google.com/file/d/1qX5KCrARB2RPCJ062JVM8fchuoZBcqVU/view"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#f3f4f6] py-2 px-3 rounded-md border flex items-center"
          >
            <div className="flex items-center">
              <ResumeIcon className="text-[#374151] w-3.5 h-3.5" />
              <span className="ms-1 text-[0.75rem] text-[#374151]">Resume</span>
            </div>
          </a>
          <a
            href="https://www.linkedin.com/in/joeylimjunyi/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#f3f4f6] py-2 px-3 rounded-md border flex items-center"
          >
            <div className="flex items-center">
              <LinkedInIcon className="text-[#374151] w-3.5 h-3.5" />
              <span className="ms-1 text-[0.75rem] text-[#374151]">
                Linkedin
              </span>
            </div>
          </a>
          <a
            href="https://wa.me/60163035651" // Direct WhatsApp chat link
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#f3f4f6] py-2 px-3 rounded-md border flex items-center"
          >
            <div className="flex items-center">
              <WhatsAppIcon className="text-[#374151] w-3.5 h-3.5" />
              <span className="ms-1 text-[0.75rem] text-[#374151]">
                +60 16 303 5651
              </span>
            </div>
          </a>
          <a
            href="mailto:joeylim016@gmail.com" // Direct WhatsApp chat link
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#f3f4f6] py-2 px-3 rounded-md border flex items-center"
          >
            <div className="flex items-center">
              <EmailIcon className="text-[#374151] w-3.5 h-3.5" />
              <span className="ms-1 text-[0.75rem] text-[#374151]">
                joeylim016@gmail.com
              </span>
            </div>
          </a>
        </div>

        <h6 className="mt-16 text-[#9CA3AF] font-semibold text-[0.875rem] mb-4">
          My Projects
        </h6>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 mb-6">
          {/* FIRST PROJECT */}
          <div className="flex-1 mb-10">
            <div className="flex items-center mb-2">
              <a
                href="https://innobat.mycscums.com.my/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center"
              >
                <span className="font-medium">Innobat.ai</span>
                <ArrowTopRightOnSquareIcon className="w-4 h-4 text-[#a2a1a6] ms-3" />
              </a>
            </div>
            <div className="text-[0.813rem] md:text-[0.938rem] leading-[1.6em] text-[#434A54]">
              AI tool that generates product ideas by analyzing a brand's
              current offerings.
            </div>
          </div>

          {/* SECOND PROJECT */}
          <div className="flex-1 mb-10">
            <div className="flex items-center mb-2">
              <a
                href="https://staging.mycscums.com.my/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center"
              >
                <span className="font-medium">MyCSC@UMS</span>
                <ArrowTopRightOnSquareIcon className="w-4 h-4 text-[#a2a1a6] ms-3" />
              </a>
            </div>
            <div className="text-[0.813rem] md:text-[0.938rem] leading-[1.6em] text-[#434A54]">
              Role-based CRM system to streamline clinic operations, built for
              MyCyberSecurity UMS™.
            </div>
          </div>

          {/* THIRD PROJECT */}
          <div className="flex-1 mb-10">
            <div className="flex items-center mb-2">
              <a
                href="https://bitview.mycscums.com.my/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center"
              >
                <span className="font-medium">BitView</span>
                <ArrowTopRightOnSquareIcon className="w-4 h-4 text-[#a2a1a6] ms-3" />
              </a>
            </div>
            <div className="text-[0.813rem] md:text-[0.938rem] leading-[1.6em] text-[#434A54]">
              AI tool that displays Bitcoin's historical prices and predictions.
            </div>
          </div>

          {/* FOURTH PROJECT */}
          <div className="flex-1 mb-10">
            <div className="flex items-center mb-2">
              <a
                href="https://ezrecipe.mycscums.com.my/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center"
              >
                <span className="font-medium">EZRecipe</span>
                <ArrowTopRightOnSquareIcon className="w-4 h-4 text-[#a2a1a6] ms-3" />
              </a>
            </div>
            <div className="text-[0.813rem] md:text-[0.938rem] leading-[1.6em] text-[#434A54]">
              A recipe recommendation tool based on selected food category.
            </div>
          </div>

          {/* FIFTH PROJECT */}
          <div className="flex-1 mb-10">
            <div className="flex items-center mb-2">
              <a
                href="https://imyourjoy.vercel.app/ws"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center"
              >
                <span className="font-medium">WhatsApp Link Generator </span>
                <ArrowTopRightOnSquareIcon className="w-4 h-4 text-[#a2a1a6] ms-3" />
              </a>
            </div>
            <div className="text-[0.813rem] md:text-[0.938rem] leading-[1.6em] text-[#434A54]">
              A tool that easily generates a direct link to start a WhatsApp
              chat with any phone number.
            </div>
          </div>

          {/* SIXTH PROJECT */}
          <div className="flex-1 mb-10">
            <div className="flex items-center mb-2">
              <a
                href="https://imyourjoy.vercel.app/poke"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center"
              >
                <span className="font-medium">Pokemon Quiz</span>
                <ArrowTopRightOnSquareIcon className="w-4 h-4 text-[#a2a1a6] ms-3" />
              </a>
            </div>
            <div className="text-[0.813rem] md:text-[0.938rem] leading-[1.6em] text-[#434A54]">
              A Pokémon quiz game based on facts about your favorite Pokémon.
            </div>
          </div>
        </div>

        <h6 className="mt-8 mb-2 text-[#9CA3AF] font-semibold text-[0.875rem]">
          My Tech Stack
        </h6>
        <LogoCarousel />
      </div>
      <hr className="mt-14 mb-8" />
      <div className="max-w-[700px] md:mx-auto mx-5 mb-8 text-[#9CA3AF] text-[0.75rem]">
        © {new Date().getFullYear()} Joey Lim Jun Yi. All rights reserved.
      </div>
    </>
  );
}

export default App;
