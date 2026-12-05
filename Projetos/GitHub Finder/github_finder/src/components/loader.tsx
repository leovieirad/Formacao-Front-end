import { FaSpinner } from "react-icons/fa";

import classes from "./Loader.module.css";

const loader = () => {
  return (
    <>
      <FaSpinner className={classes.loader} />
    </>
  );
};

export default loader;
