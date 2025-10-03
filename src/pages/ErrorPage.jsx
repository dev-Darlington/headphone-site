import { Link } from "react-router-dom"
import { FaExclamationTriangle } from "react-icons/fa"
import { FaLongArrowAltLeft } from "react-icons/fa"


const ErrorPage = () => {
  return (
    <div className="w-full h-[100vh] flex flex-col items-center justify-center space-y-6 bg-slate-600 font-varela">
        <div className="flex flex-col gap-4 items-center">
        <h1 className="text-6xl font-bold text-yellow-500">
            404
        </h1>
        <FaExclamationTriangle className="text-6xl font-bold text-yellow-500" />
        <p className="text-xl font-semibold tracking-wide text-amber-300">Page Not Found</p>
        </div>
        <div className="flex flex-col items-center">

        <Link to="/" className="text-xl font-semibold text-white/30 hover:text-white bg-slate-400 px-5 py-2 rounded">Go Back</Link>    
        <FaLongArrowAltLeft className="text-2xl w-[100px]"/>
        </div>
    </div>
  )
}
export default ErrorPage