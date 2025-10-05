import React from "react";
import Text from "../../../../common/components/Text";
import InputBox from "../../../../common/components/InputBox";
const LoginCard = () => {
  return (
    <div style={{display:'flex', flexDirection:'column', alignItems:'center',gap:'20px' }}>
      <Text>Login</Text>
      <div style={{display:'flex', flexDirection:'column', gap:'8px', backgroundColor:'red', width:'240px'}}>
        <InputBox />
        <InputBox />
      </div>
    </div>
  );
};

export default LoginCard;
