import React from "react";
import { useLoader } from "./LoaderContext";
import Loader from "../../common/components/LoaderComponent";

const ShowLoaderGlobal = () => {
  const { visible } = useLoader();
  console.log("lorem")
  return <>{visible && <Loader />}</>;
};

export default ShowLoaderGlobal;
