import React from "react";
import Image from "next/image";
import { Card } from "antd";
import loading from "../../../public/images/loadinggray.png";
import blank from "../../../public/images/blankgray.png";
import clock from "../../../public/images/icons/clock.svg";
import profile from "../../../public/images/icons/social/user.png";
import mail_icon from "../../../public/images/icons/social/email.png";
import Tele from "./telelink.js";
import Ig from "./iglink.js";

import { useState } from "react";
import MyModal from "./Modal";

const { Meta } = Card;
StuOrgCard.propTypes = {};

function StuOrgCard({ detail, clusterName }) {
  const [show, setShow] = useState(false);


  if (detail.Pic == "") {
    return (
      <>
        <Card
          style={{
            maxWidth: "350px",
            display: "flex",
            flexDirection: "column",
            boxShadow:
              "0 1px 2px -2px rgba(0, 0, 0, 0.16), 0 3px 6px 0 rgba(0, 0, 0, 0.12), 0 5px 12px 4px rgba(0, 0, 0, 0.09)",
          }}
          hoverable
          cover={
            <div className="h-[200px] relative w-[350px] overflow-hidden">
                <Image
                  blurDataURL={loading}
                  src={blank}
                  alt={""}
                  layout="fill"
                  objectFit="cover"
                />
            </div>
          }
          onClick={() => setShow(!show)}
        >
          <Meta
            title={detail["Club Name"]}
            description={<p className="whitespace-pre">{detail["Club Schedule"]}</p>}
            style={{ overflow: "hidden", maxHeight: "80px" }}
          />
        </Card>

        {show && (
          <MyModal change={setShow} detail={detail} clusterName={clusterName} />
        )}
        </>
      );
  } else {
    return (
      <>
        <Card
          style={{
            maxWidth: "350px",
            display: "flex",
            flexDirection: "column",
            boxShadow:
              "0 1px 2px -2px rgba(0, 0, 0, 0.16), 0 3px 6px 0 rgba(0, 0, 0, 0.12), 0 5px 12px 4px rgba(0, 0, 0, 0.09)",
          }}
          hoverable
          cover={
            <div className="h-[200px] relative w-[350px] overflow-hidden">
                <Image
                  blurDataURL={loading}
                  src={detail.Pic}
                  alt={""}
                  layout="fill"
                  objectFit="cover"
                />
            </div>
          }
          onClick={() => setShow(!show)}
        >
          <Meta
            title={detail["Club Name"]}
            description={<p className="whitespace-pre-wrap">{detail["Club Schedule"]}</p>}
            style={{ overflow: "hidden", maxHeight: "80px"}}
          />
        </Card>

        {show && (
          <MyModal change={setShow} detail={detail} clusterName={clusterName} />
        )}
      </>
    );
  }
}

export default StuOrgCard;
