import React, {useEffect, useState} from "react";
import Button from "@mui/material/Button"
import Box from "@mui/material/Box"
import Modal from "@mui/material/Modal"
import Typography from "@mui/material/Typography"
import Image from "next/image";
import styles from "../../pages/night-fiesta.module.css";
import { styled } from '@mui/material/styles';


const ModalBox = styled(Box)`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 60%;
  background-color: #383838;
  border: 2px solid #000;
  box-shadow: 24px;
  padding: 30px;
`;

const ModalBoxMobile = styled(ModalBox)`
  @media (max-width: 600px) {
    width: 90%;
    padding: 20px;
  }
`;

export default function BoothModal(props) {
    const [open, setOpen] = useState(false)
    const [show, setShow] = useState(false)
    const [isMobile, setIsMobile] = useState(false);

    const handleOpen = () => {
        setOpen(true)
    }
    const handleClose = () => {
        setOpen(false)
    }

    useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 600px)');
    setIsMobile(mediaQuery.matches);

    const handleChange = (event) => {
      setIsMobile(event.matches);
    };

    mediaQuery.addListener(handleChange);

    return () => {
      mediaQuery.removeListener(handleChange);
    };
  }, []);

    useEffect(() => {
    setShow(true);
  }, []);
     BoothModal.defaultProps = {
      photo: false
    }
    return (
        <>
        <a className='hover:cursor-pointer hover:text-blue-600 text-white md:text-left text-center font-bigshoulder font-bold md:text-[1.5vw] p-0 text-[4vw] tracking-wider' onClick={handleOpen}>{props.booth}</a>
        <Modal
          open={open}
          onClose={handleClose}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
              {isMobile ? (
          <div className={`${styles.headerNightFiesta} ${show ? styles.fadeModalMobile : ""}`}>
            <ModalBoxMobile>
              <h1 className='font-medium font-bigshoulder text-[3vw] tracking-wider text-[#FF57F8] font-extrabold' id="modal-modal-title" variant="h6" component="h2">
                    {props.booth}
                </h1>
                <div className='flex md:flex-row flex-col-reverse mt-4 gap-6'>
                    <h1 className='text-white font-poppins font-bold text-[2.2vw] w-full'>{props.description}</h1>
                    <div className='w-7/12 mx-auto md:mx-0 bg-cover my-auto'>
                        <a href={props.url} target='_blank' rel="noreferrer"><Image loading="eager" alt='student-org-logos' src={props.photo}/></a>
                        <h1 className='text-white text-center font-poppins text-[3.5vw] pt-2 font-bold'>{props.igtag}</h1>
                    </div>
                </div>
            </ModalBoxMobile>
          </div>
          ) : (
          <div className={`${styles.headerNightFiesta} ${show ? styles.fadeModal : ""}`}>
            <ModalBox>
                <h1 className='font-medium font-bigshoulder text-[2.5vw] tracking-wider text-[#FF57F8] font-extrabold' id="modal-modal-title" variant="h6" component="h2">
                    {props.booth}
                </h1>
                <div className='flex md:flex-row flex-col-reverse mt-4 gap-6'>
                    <h1 className='text-white font-poppins font-bold text-[1vw] w-7/12'>{props.description}</h1>
                    <div className='w-4/12 mx-auto md:mx-0 bg-cover my-auto'>
                        <a href={props.url} target='_blank' rel="noreferrer">
                            <Image loading="eager" alt='student-org-logos' src={props.photo}/>
                            <h1 className='text-white text-center hover:text-blue-600 font-poppins text-[1.8vw] font-bold'>{props.igtag}</h1>
                        </a>
                    </div>
                </div>
            </ModalBox>
          </div>
                  )}
        </Modal>
     </>
    )
}
