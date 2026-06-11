import React, { useState } from "react";

interface UserData {
  showFirstName: boolean;
  showLastName: boolean;
  firstName: string;
  lastName: string;
}
const ShowHideApp: React.FC = () => {
  const [userData, setUserData] = useState<UserData>({
    showFirstName: false,
    showLastName: false,
    firstName: "Hari",
    lastName: "Gadi",
  });

  const handleShowFirstName = () => {
    setUserData((prev) => ({
      ...prev,
      showFirstName: !prev.showFirstName,
    }));
  };
  const handleShowLastName = () => {
    setUserData((prev) => ({
      ...prev,
      showLastName: !prev.showLastName,
    }));
  };
  return (
    <div className="flex flex-col justify-center items-center p-10 box-border bg-linear-to-r from-[#fa7257] to-[#fc63a7]">
      <h1 className="text-6xl font-semibold text-[#ffffff] font-[roboto]">
        Show/Hide App
      </h1>
      <div className="flex flex-row gap-10 items-center justify-center mt-6">
        <div>
          <button
            className="py-1 px-2 rounded-md box-border bg-[#fddddb] text-[#dd1264] cursor-pointer"
            onClick={handleShowFirstName}
          >
            Show First Name
          </button>
          <div
            className={`p-4 rounded-md box-border bg-[#fddddb] text-black mt-4 flex flex-col justify-center items-center text-3xl ${userData?.showFirstName ? "visible" : "invisible"}`}
          >
            {userData?.firstName}
          </div>
        </div>
        <div>
          <button
            className="py-1 px-2 rounded-md box-border bg-[#fddddb] text-[#dd1264] cursor-pointer"
            onClick={handleShowLastName}
          >
            Show Last Name
          </button>
          <div
            className={`p-4 rounded-md box-border bg-[#fddddb] text-black mt-4 flex flex-col justify-center items-center text-3xl ${userData?.showLastName ? "visible" : "invisible"}`}
          >
            {userData?.lastName}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShowHideApp;
