import {link} from "react-router-dom";
const Header = () => {
  return (
    <>
      <div className="w-full border bg-blue-600 p-3 flex justify-between items-center">
        <Link to={"/"} className="text-3xl text-white font-extrabold">My Webiste</Link>

        <div className="flex gap-5">
          <link to={"/register"} className="w-min border rounded py-2 px-5 bg-blue-600 hover:bg-blue-800 text-white">
            Register
          </link>
          <link to={"./login"} className="w-min border rounded py-2 px-5 bg-blue-600 hover:bg-blue-800 text-white">
            Login
          </link>
        </div>
      </div>
    </>
  );
};

export default Header;