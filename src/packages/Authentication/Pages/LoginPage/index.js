import React, { useState } from "react";
import ShowCustomToast from "../../../../common/components/Toast/ShowToast";
import { useLoader } from "../../../../global/Loader/LoaderContext";
import InputBox from "../../../../common/components/InputBox";
import Icon from "../../../../common/assets/Icons";
import Button from "../../../../common/components/Button";
import LandingImage from "../../../../common/assets/Images/LandingPage.png";
import Dropdown from "../../../../common/components/Dropdown";
import LoginCard from "../../Components/LoginCard";
const Login = () => {
  const { showLoader, hideLoader } = useLoader();
  const [selectedValue, setSelectedValue] = useState("");
  const [loginCredentials, setLoginCredentials] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLoginCredentials((prev) => ({
      ...prev,
      [name]: value,
    }));
    console.log(loginCredentials);
  };  
  const items = [
    { value: "en", label: "English" },
    { value: "hi", label: "हिंदी" },
  
  ];
  const onLogin = () => {
    if (!loginCredentials?.username || !loginCredentials?.password) {
      showLoader();
      setTimeout(() => {
        hideLoader();
        ShowCustomToast({
          title: "Profile Incomplete",
          subtitle: "Please verify your email to continue.",
          buttonText: "Verify Now",
          onClick: () => alert("Clicked verify!"),
        });
      }, 2000);
    } else {
      console.log(loginCredentials);
    }
  };

  return (
    <div style={{ flex: 1, height: "100vh", width: "100vw", display: "flex" }}>
      <div style={{ flex: 1, height: "100%", padding: "2rem" }}>
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            objectFit: "contain",
          }}
        >
          <img
            src={LandingImage}
            style={{ maxWidth: "100%", maxHeight: "100%" }}
          />
        </div>
      </div>
      <div
        style={{
          flex: 1,
          height: "100%",
          padding: "2rem",
          display:'flex',
          alignItems:'center',
          justifyContent:'center'
        }}
      >
        {/* Dropdown for Language Selection */}
        {/* <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
      
          }}
        >
          <Dropdown
            options={items}
            value={selectedValue}
            onChange={setSelectedValue}
            icon={<Icon.Language size='small'/>}
          />

        </div> */}
        <LoginCard/>
      </div>
    </div>
  );
};

export default Login;
