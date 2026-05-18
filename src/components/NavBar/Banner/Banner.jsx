import bannerImg from "../../../assets/banner-main.png";
import backgroundImage from "../../../assets/bg-shadow.png"

const Banner = () => {
  return (
    <div className="container mx-auto h-120  rounded-xl mt-6 bg-black" style={{backgroundImage: `url(${backgroundImage})`}}>
      <div className="flex justify-center mt-10">
        <img src={bannerImg} alt="" />
      </div>
      <div className="text-center space-y-2.5">
        <h3 className="text-[40px] font-bold mt-9 text-white">
          Assemble Your Ultimate Dream 11 Cricket Team
        </h3>
        <p className="font-bold text-white ">Beyond Boundaries Beyond Limits</p>
      </div>
      <div className="flex justify-center">

      <button className="btn btn-warning mt-4" >Claim Free Credit</button>
      </div>
    </div>
  );
};

export default Banner;
