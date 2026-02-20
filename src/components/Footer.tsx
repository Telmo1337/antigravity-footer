import LinksOne from "../data/_footer/LinksOne"
import LinksThree from "../data/_footer/LinksThree"
import LinksTwo from "../data/_footer/LinksTwo"


const Footer = () => {
    return (
        <>
            <footer className="flex items-center justify-center h-screen">
                <div className="max-w-8xl mx-auto px-6">
                    <div className="grid grid-cols-1 mx-10 md:mx-0 md:grid-cols-3 gap-12">
                        <h2 className="text-3xl font-medium">
                            Experience liftoff
                        </h2>

                        <LinksOne />
                        <LinksTwo />
                    </div>

                    <div className="flex justify-center mt-24">
                        <h1 className="text-[18vw] leading-[0.8] font-medium tracking-tight">
                            Antigravity
                        </h1>
                    </div>

                    <div className="grid grid-cols-1 mx-10 md:mx-0 md:grid-cols-3 mt-24">
                        <h2 className="text-2xl font-medium">Google</h2>
                        <LinksThree />
                    </div>
                </div>
            </footer>
        </>
    )
}

export default Footer