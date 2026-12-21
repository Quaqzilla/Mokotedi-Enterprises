import logo from "../../assets/logo/logo.png";
import temp from "../../assets/images/tempbg.png";

const Loading = () => {
    return(
        // The main section covers the whole of the page
        <section className="flex flex-col justify-center h-screen w-screen items-center gap-4 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${temp})` }}
        >

            <img src={logo} alt="Company Logo" className="w-40 h-30 md:w-65 md:h-50"/>

            <div>
                <h1 className="text-3xl md:text-5xl">Under <b className="text-[#2F6680]">DEVELOPMENT</b></h1>
            </div>
            
            <div>
              <p className="text-sm text-center md:text-lg">We are working hard to bring you something amazing.</p>
              <p className="text-sm text-center md:text-lg">Please check back soon!</p>  
            </div>

        </section>
    )
}

export default Loading;
