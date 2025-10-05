// src/utils/showCustomToast.js
import { toast } from "react-toastify";
import CustomToast from "../CustomToast";

 const ShowCustomToast = ({ title, subtitle, buttonText, onClick }) => {
  toast(
    <CustomToast
      title={title}
      subtitle={subtitle}
      buttonText={buttonText}
      onClick={onClick}
    />,
    {
      position: "top-center",
      autoClose: true, // You can set this to true if you want it to close automatically
      closeOnClick: true,
      draggable: false,
      theme: "dark",
    }
  );
};
export default ShowCustomToast