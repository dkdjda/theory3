import { Shield } from "lucide-react";
import Title from "../atoms/Title";
import SubTitle from "../atoms/SubTitle";
import Service from "../atoms/Service";
import Button from "../atoms/Button";

const Hero = () => {
  return (
    <>
      <Title color={"white"}>전문 에어컨 세탁기 세척 서비스</Title>
      <Title color={"blue"}>깨끗하고 건강하게</Title>
      <SubTitle>전문가의 세척</SubTitle>
      <SubTitle>공간이 새로워집니다.</SubTitle>
      <div className="flex justify-center items-center gap-8">
        <Service
          icon={<Shield color={"blue"} />}
          service={"100% 친환경 세제"}
        />
        <Service
          icon={<Shield color={"blue"} />}
          service={"100% 친환경 세제"}
        />
        <Service
          icon={<Shield color={"blue"} />}
          service={"100% 친환경 세제"}
        />
        <Service
          icon={<Shield color={"blue"} />}
          service={"100% 친환경 세제"}
        />
      </div>
      <Button>지금 예약하기</Button>
    </>
  );
};

export default Hero;
