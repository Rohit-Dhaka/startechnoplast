import React from "react";
import { User, Mail, Phone, MessageSquare } from "lucide-react";

const CustomerEnquiry = () => {
  return (
    <section className=" bg-gray-100">
      <div className="container  py-[120px]">
        {/* <h6 className=" font-poppins font-normal">Contact us</h6>         */}
        <h3 className="font-poppins text-[48px] font-bold  text-center pb-[48px]">
          Customer Enquiry Form
        </h3>
        <form>
          <div className=" border-[1px] border-solid  border-[#000000] rounded-md  flex gap-2 items-center px-4   mt-5">
            <User />
            <input
              type="text"
              placeholder="Your Name"
              className=" font-poppins  font-normal bg-transparent   w-full py-3  outline-none"
            />
          </div>
            <div className=" border-[1px] border-solid  border-[#000000] rounded-md  flex gap-2 items-center px-4  mt-5 ">
            <Mail />
            <input
              type="email"
              placeholder="Your Email"
              className=" font-poppins  font-normal bg-transparent   w-full py-3  outline-none"
            />
          </div>
            <div className=" border-[1px] border-solid  border-[#000000] rounded-md  flex gap-2 items-center px-4   mt-5">
            <Phone />
            <input
              type="number"
              placeholder="Phone Number"
              className=" font-poppins  font-normal bg-transparent   w-full py-3  outline-none"
            />
          </div>
            <div className=" border-[1px] border-solid  border-[#000000] rounded-md  flex gap-2 items-start px-4  py-3 my-5 ">
            <MessageSquare  className="" />
            <textarea  placeholder="Enter message" className=" font-poppins  font-normal bg-transparent   w-full   outline-none"></textarea>
           
          </div>
          <input type="submit" value='Submit Enquiry' className="font-poppins cursor-pointer bg-gradient-to-r text-white font-medium from-[#6022EA] to-purple-900 py-3 w-full rounded-full"  />
        </form>
      </div>
    </section>
  );
};

export default CustomerEnquiry;
