import "./VideoSection.css"
import video_1 from "../../assets/videos/video_1.mp4"

export default function VideoSection() {
  return (
    <div className="CP VideoSection_c">
      <p className="sectionTitle w-full">Project About</p>
      <div className=" AboutProject grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div className="videoCardContainer">
          <video controls>
              <source src={video_1} type="video/mp4" />
          </video>
        </div>
        <div className="AboutProjectContent">
            <p className="AboutProjectContentTitle mb-3">Program Description</p>
            <p className="AboutProjectContentDesc mb-5">From room reservations and guest check-ins to payment processing and staff coordination, our platform empowers you to manage bookings, operations, and customer experiences in one seamless dashboard.</p>
        </div>
      </div>
    </div>
  )
}
