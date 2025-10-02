import React, {useEffect, useRef, useState} from "react"
import NightFiestaNavigation from "../components/nightfiesta/NightFiestaNavigation";
import Image from "next/image";
import Script from 'next/script'
import Head from 'next/head'
import BoothModal from '../components/nightfiesta/BoothModals'
import styles from './night-fiesta.module.css';

// import team photos
import deco from "../../public/images/nightfiesta/team-pics/DECO-2.png"
import finance from "../../public/images/nightfiesta/team-pics/FINANCE-2.png"
import games from "../../public/images/nightfiesta/team-pics/GAMES-2.png"
import logistics from "../../public/images/nightfiesta/team-pics/LOGISTICS-2.png"
import food from "../../public/images/nightfiesta/team-pics/FOOD.png"
import pd from "../../public/images/nightfiesta/team-pics/PD-2.png"
import perf from "../../public/images/nightfiesta/team-pics/PERFORMANCE-2.png"
import pubs from "../../public/images/nightfiesta/team-pics/PUBS-2.png"
import sponsor from "../../public/images/nightfiesta/team-pics/SPONSOR.png"

// import all background images
import map from "../../public/images/nightfiesta/map.png"
import igicon1 from "../../public/images/nightfiesta/instagram-icon.svg"
import igicon2 from "../../public/images/nightfiesta/instagram-icon2.png"

// import all fifth-row logos for modals
import astro from "../../public/images/nightfiesta/student-org-icons/Astro.png"
import ballroom from "../../public/images/nightfiesta/student-org-icons/Ballroom.png"
import bands from "../../public/images/nightfiesta/student-org-icons/Bands.png"
import ddz from "../../public/images/nightfiesta/student-org-icons/DDZ.png"
import drama from "../../public/images/nightfiesta/student-org-icons/Drama.png"
import floorball from "../../public/images/nightfiesta/student-org-icons/Floorball.png"
import greenprint from "../../public/images/nightfiesta/student-org-icons/Greenprint.png"
import gunpla from "../../public/images/nightfiesta/student-org-icons/Gunpla.png"
import klec from "../../public/images/nightfiesta/student-org-icons/KLEC.png"
import makerspace from "../../public/images/nightfiesta/student-org-icons/Makerspace.png"
import mountaineering from "../../public/images/nightfiesta/student-org-icons/Mountaineering.png"
import mrs from "../../public/images/nightfiesta/student-org-icons/MRS.png"
import mvmc from "../../public/images/nightfiesta/student-org-icons/MVMC.png"
import root from "../../public/images/nightfiesta/student-org-icons/ROOT.png"
import scratch from "../../public/images/nightfiesta/student-org-icons/Scratch.jpg"
import swimming from "../../public/images/nightfiesta/student-org-icons/Swimming.png"
import taal from "../../public/images/nightfiesta/student-org-icons/Taal.png"
import ulti from "../../public/images/nightfiesta/student-org-icons/Ulti.png"
import vb from "../../public/images/nightfiesta/student-org-icons/VB.png"
import voco from "../../public/images/nightfiesta/student-org-icons/Voco.png"
import winds from "../../public/images/nightfiesta/student-org-icons/Winds.png"
import energy from "../../public/images/nightfiesta/student-org-icons/Energy.png"
import funktion from "../../public/images/nightfiesta/student-org-icons/Funktion.png"
import keyboard from "../../public/images/nightfiesta/student-org-icons/Keyboard.png"
import rootlogo from "../../public/images/logo/root_logo_white.png"

// import background icons
import headertopleft from "../../public/images/nightfiesta/background-icons/Ellipse 2.svg"
import headertopright from "../../public/images/nightfiesta/background-icons/Ellipse 5.svg"
import headerbottomleft from "../../public/images/nightfiesta/background-icons/Ellipse 1.svg"
import headerbottomright from "../../public/images/nightfiesta/background-icons/headerbottomright.svg"
import eventmaptopright from "../../public/images/nightfiesta/background-icons/eventmaptopright.svg"
import perfschedtopright from "../../public/images/nightfiesta/background-icons/perfschedtopright.svg"
import perfschedbottomright from "../../public/images/nightfiesta/background-icons/Ellipse 6.svg"
import teamtopright from "../../public/images/nightfiesta/background-icons/Ellipse 6 (1).svg"
import logos from "../../public/images/nightfiesta/logos.png"
import logosmobile from "../../public/images/nightfiesta/logosmobile.png"
import ultraviolit from "../../public/images/nightfiesta/ultraviolit.png"
import nightfiesta from "../../public/images/nightfiesta/nightfiesta.png"

// teampics edit here
const teampics = [
    {
        title: 'PROJECT DIRECTORS',
        members: ['Darren Chan', 'Joshua Tan'],
        photo: pd
    },
    {
        title: 'PERFORMANCE',
        members: ['Ethan Choo', 'Ooi Jia Sheng', 'Kuang Khant Htet', 'Mohd Al-Ahda'],
        photo: perf
    },
    {
        title: 'DECORATIONS',
        members: ['Oh Yu Fang', 'Brayden Tang', 'Nicole Ow', 'Muhammad Aqif Yeo'],
        photo: deco
    },
    {
        title: 'LOGISTICS',
        members: ['Manson Lee', 'Muhamad Aish', 'Ong Jun Bin', 'Aster Leong Shaun Ang'],
        photo: logistics
    },
    {
        title: 'FINANCE',
        members: ['Jaikirat Kaur Narula', 'Ching Xin Wei'],
        photo: finance
    },
    {
        title: 'GAMES',
        members: ['Parth Kumar', 'Caitlin Wong', 'Jeslyn Wang', 'Hannah Eva Jacob', 'Mithunbalaji MG'],
        photo: games
    },
    {
        title: 'FOOD',
        members: ['Thannirmalai Kavithaa', 'Anushka Molgi'],
        photo: food
    },
    {
        title: 'PUBLICITY',
        members: ['Ryner Tan', 'Sarah Chua', 'Bundhoo Simriti', 'Hannah Lim', 'Clarissa Tay', 'Ng Sihui', 'Ng Wan Xing', 'Ashley Koh', 'Yang Si Jun'],
        photo: pubs
    },
    {
        title: 'SPONSORSHIP',
        members: ['Royden Yang'],
        photo: sponsor
    },
]

// const creditnames =
// ['Astronomers Interest Group',
// 'Ballroom Dancing Club',
// 'Bands Club',
// 'Dance DerivativeZ Club (DDZ)',
// 'Drama Club',
// 'Energy Club',
// 'Floorball Club',
// 'FUNKtion Club',
// 'Greenprint Club',
// 'Gunpla Club',
// 'Keyboard Warriors Interest Group',
// 'Korean Language Enrichment Club (KLEC)',
// 'Makerspace Club',
// 'Modern Visual Media Circle Club (MVMC)',
// 'Mountaineering Club',
// 'Photographic Circle Club',
// 'Productions Club',
// 'Scratch Club',
// 'SUTD Multi-Rotor Club (MRS)',
// 'Swimming Club',
// 'Taal Indian Dance Club',
// 'Ultimate Club',
// 'Vocomotives Club',
// 'Volleyball Club',
// 'Wind Ensemble Club',
// ]

// booth infos edit here
const BoothsData = [
    {
    name: 'A0 ROOT Escape Room',
    photo: root,
    url: 'https://instagram.com/sutdlife',
    instagram: '@sutdlife',
    description: 'A group of friends were invited to a nightclub, but one was murdered! Help solve the mystery of which one of the friends killed the victim along with the help of the narrator, the night club DJ who was at the scene of the crime! Visit the ROOTree to walk down the memory lanes of the events we had and fun moments together! Brought to you by the SUTD Student Government (ROOT). ROOT, the Student Government of SUTD, acts as a reliable middleman by facilitating engagement between the school management and student population. The various committees within ROOT come together to accomplish numerous duties, such as addressing feedback and fifth row matters as well as organising major campus-wide events and thus have contributed greatly to the school\'s culture. With a firm and all-encompassing structure, that serves as the backbone of the student body in SUTD, ROOT strives to improve communication between the students and school management that will bring great value to the students’ lives on top of their academics.'
    },
    {
    name: 'B1 Stargazing Session',
    url: 'https://instagram.com/sutd_astro',
    instagram: '@sutd_astro',
    photo: astro,
    description: 'Stargazing is a chance to connect with the cosmos, as the celestial bodies inspire thoughts about our place in the universe. Experience first hands on the telescope, accompanied by a GPS tracker mount, here at Night Fiesta! Brought to you by the SUTD Astronomers Interest Group. Come look at the night sky with us and get angry at the clouds blocking our view together!'
    },
    {
    name: 'A1 Drone Racing Challenge',
    url: 'https://instagram.com/sutdrones',
    instagram: '@sutdrones',
    photo: mrs,
    description: 'Elevate your Night Fiesta experience at the one-of-a-kind drone photo booth or thrilling, high-speed aerial maneuver with drone racing. With its combination of technical mastery, creative expression, and competitive spirit, you must visit the MRS Booth! Join the Drone Racing at 6.30pm. 7.30pm, 8.30pm and 9.30pm! Brought to you by the SUTD Multi-Rotor Club. Multi Rotor SUTD (MRS) is a 5th row which aims to spread the interest of drones, engineering and the maker culture. Students can gain knowledge on drones and develop their maker skills through various projects, or simply just learn to fly for fun. MRS allows students to exercise the freedom of imagination and push themselves to develop their ideas and designs to the fullest. Follow us on Instagram @sutdrones.'
    },
    {
    name: 'B2 Floorball Shoot Off',
    url: 'https://instagram.com/sutdfloorball',
    instagram: '@sutdfloorball',
    photo: floorball,
    description: 'What’s more satisfying then scoring a goal into the floorball goal with LED lights to celebrate your goal! Find ice pops and drinks here too. Brought to you by the SUTD Floorball Club. SUTD Floorball is a tight-knitted family built upon the joy of playing this fast-paced and exhilarating sport. We gather thrice a week to escape from our hectic lifestyles, by engaging in a fun game of Floorball. Not only do we work hard on court, we also strengthen our bonds via post-training suppers and camps such that friendships are forged both on and off court. Aside from regular training, both our girls and guys team often partake in friendlies and external competitions, allowing students to get increased exposure to the sport. In 2019, both teams participated in the SUnG games against the other universities in Singapore. More than half of our girls\' team consisted of freshies with no experience prior, but this did not stop SUTD from achieving their very first female sports win. If you are new to Floorball, fret not because who knows what potential lies within you. No matter young or old, experienced or not, SUTD Floorball welcomes you! Follow us on Instagram @sutdfloorball.'
    },
    {
    name: 'A2 Pre-Loved Clothes',
    url: 'https://instagram.com/sutdgreenprint',
    instagram: '@sutdgreenprint',
    photo: greenprint,
    description: 'Shop sustainably and stylishly with Greenprint’s collection of pre-loved shirts! You might be able to discover hidden gems and unique finds in their curated selection of second-hand shirts. Brought to you by the SUTD Greenprint Club. SUTD’s environment club working on sustainable student projects and events to spread awareness. Follow us on Instagram @sutdgreenprint.'
    },
    {
    name: 'B3 Frisbee Disc Bowling',
    url: 'https://instagram.com/sutdultimate',
    instagram: '@sutdultimate',
    photo: ulti,
    description: 'Test your aim and accuracy with our exciting frisbee carnival game - perfect for players of all ages and skill levels. Brought to you by the SUTD Ultimate Club. Chasing discs together. A team, a family, a place we call home. @sutdultimate. Follow us on Instagram @sutdultimate.'
    },
    {
    name: 'A3 DIY Paracords',
    url: 'https://instagram.com/sutdmountaineering',
    instagram: '@sutdmountaineering',
    photo: mountaineering,
    description: 'Personalise your very own paracord with different colours and use it as bottle holder or buckles! Such a useful and practical skill for those who enjoy outdoor adventures, like our Mountaineering members, too! Brought to you by the SUTD Mountaineering Club. SUTD Mountaineering aims to cultivate a love for the outdoors and an appreciation for nature through affordable and accessible hiking opportunities, as well as more technical mountaineering expeditions for the ardent explorer. We conduct physical training, workshops, climbing, abseiling and hiking sessions throughout the year to equip our mountaineers with the relevant skills and conditioning required to participate and organise expeditions. Do join us if you love the outdoors and the thrill of exploring new places and redefining your limits! Follow us on Instagram @sutdmountaineering.'
    },
    {
    name: 'B4 KLEC Karaoke+Dance',
    url: 'https://instagram.com/sutd_klec',
    instagram: '@sutd_klec',
    photo: klec,
    description: 'Music and dance unites people. Challenge yourself to a KPOP song or dance and you might be the Oppa/Nuna we’re looking for! Brought to you by the SUTD Korean Language Enrichment Club. Promote enthusiasm for Korean language and culture so that students may connect to the up and rising Korean design and technology field. Follow us on Instagram @sutd_klec.'
    },
    {
    name: 'A4 MVMC Art Exhibition',
    url: 'https://instagram.com/sutd.mvmc',
    instagram: '@sutd.mvmc',
    photo: mvmc,
    description: 'Explore the diverse range of art forms, styles, and techniques from our talented student artists from MVMC in this one-of-a-kind exhibition. It will be an unforgettable experience as it showcases the exceptional creativity and potential they have! Brought to you by the SUTD Modern Visual Media Circle. MVMC offers the time and space for like-minded artists and illustrators from any background to share their art with others, and learn from one another! We hold drawing studies, drawing themes, and also other art and craft activities. Be it traditional or digital art, experienced or beginner, everyone is welcome to join!! Follow us on Instagram @sutd.mvmc.'
    },
    {
    name: 'B5 Karaoke Booth',
    url: 'https://instagram.com/sutdvocomotives',
    instagram: '@sutdvocomotives',
    photo: voco,
    description: 'Bring out your inner rockstar and let your voice be heard at our karaoke booth! Brought to you by the SUTD Vocomotive Club. Vocomotives is SUTD\'s resident acapella group. They enjoy covering songs of all genres and just having fun while singing and making music with just voice We are a group of students passionate about music and singing who come together and have fun trying to become better singers and beatboxers Musically inclined students with a passion to learn, they give their best and most in every performance they do! Follow us on Instagram @sutdvocomotives.'
    },
    {
    name: 'A5 Keyboard Experience',
    url: 'https://instagram.com/sutd_keebwarriors',
    instagram: '@sutd_keebwarriors',
    photo: keyboard,
    description: 'Are you a keyboard warrior? Challenge yourself to a game of typing test with their keyboard and you might have the fastest fingers. Brought to you by the SUTD Keyboard Warriors Interest Group. Enthusiast as well as beginners making and modding mechanical keyboards. Follow us on Instagram @sutd_keebwarriors.'
    },
    {
    name: 'B6 Plasma Speaker',
    url: 'https://instagram.com/sutd_energyclub',
    instagram: '@sutd_energyclub',
    photo: energy,
    description: 'Enjoy a playlist of songs using a plasma speaker made out of a flyback transformer! Wondering how the science behind it? Come interact and learn how they modulate the pulses with an audio signal and change the frequency of the arcs. @sutd_energyclub. Brought to you by the SUTD Energy Club. Our club aims towards clean and sustainable energy by educating our members and fellow peers on ways to incorporate them into their work through thinking, prototyping and fabricating sustainable solutions for modern day problems. Our work vary from long term projects to conducting TinkerDay Workshops for the student population. Follow us on Instagram @sutd_energyclub.'
    },
    {
    name: 'A6 Air Hockey',
    url: 'https://instagram.com/sutdmakers',
    instagram: '@sutdmakers',
    photo: makerspace,
    description: 'Enjoyed by all age groups, air hockey can be played by anyone with quick reflexes. Come compete in a game on Makerspace’s very own air hockey table with 3D printed plucks. Brought to you by the SUTD Makerspace Club. A place for like-minded individuals with a strong interest in both technical and craft related projects to come together. Follow us on Instagram @sutdmakers.'
    },
    {
    name: 'B7 Crossnet Volleyball',
    url: 'https://instagram.com/vballsutd',
    instagram: '@vballsutd',
    photo: vb,
    description: 'Get ready to bump, set, and spike your way to victory with the Crossnet Volleyball game - perfect for players of all ages and skill levels. Brought to you by the SUTD Volleyball CLub. A group of passionate and friendly people who wants to improve their skills all the while having fun and building memorable friendships. Follow us on Instagram @vballsutd.'
    },
    {
    name: 'A7 Claw Machine',
    url: 'https://instagram.com/gunplacollege',
    instagram: '@gunplacollege',
    photo: gunpla,
    description: 'Experience the thrill of the hunt with Gunpla’s exciting claw machine! Will you be able to grab the model kits? Brought to you by the SUTD Gunpla Club. We are a hobbyist club where we gather to build, discuss, innovate and design plastic models! Come join us for chill and relaxing sessions building what you love! Follow us on Instagram @gunplacollege'
    },
    {
    name: 'C1 Ping Pong Pool',
    url: 'https://instagram.com/sutd_swimming',
    instagram: '@sutd_swimming',
    photo: swimming,
    description: 'Tried Beer Pong? Swimming IG is here to challenge you to their very own version of it, Ping Pong Pool! It may seem simple to land ping pong balls into cups, but they added a twist, i.e. the cups will be floating on water. Will you be the Ping Pong King they’re looking for? Brought to you by the SUTD Swimming Interest Group. We enjoy swimming, both casual and competitive! Come down to the pool to swim with us today! Follow us on Instagram @sutd_swimming.'
    },
    {
    name: 'A8 Ballroom Display',
    url: 'https://instagram.com/sutdballroom',
    instagram: '@sutdballroom',
    photo: ballroom,
    description: 'Over the centuries, ballroom dance has evolved to include a wide range of styles and techniques, each with its own unique characteristics and cultural significance. Learn more about this graceful dance at their booth and buy their custom made keychains! Brought to you by the SUTD Ballroom Dancing Club. SUTD Ballroom Dancing started in 2015 and has been practicing standard ballroom ever since. The club does all five dances in standard ballroom: waltz, tango, Viennese waltz, slow foxtrot and quickstep, and the members are given regular opportunities to take part in international competitions. We have a resident coach, Mr Terrence Low, who oversees our progress and helps us with our trainings, which takes place every wednesday and friday, from 7pm to 10pm in dance studios 3-5. Follow us on Instagram @sutdballroom.'
    },
]

const PerformanceData = [
    {
        name: 'Scratch (DJ) 1',
        url: 'https://instagram.com/sutdscratch',
        instagram: '@sutdscratch',
        photo: scratch,
        description: 'Kickstarting the Night Fiesta performances at 6.30pm is Scratch, our very own club that does DJing, electronic music appreciation¸ live mixing of a lot of different genres. And maybe a bit of electronic music production. Rave to our funky theme at Night Fiesta! Follow us on Instagram @sutdscratch.',
    },
    {
        name: 'Taal Indian Dance',
        url: 'https://instagram.com/sutdtaal',
        instagram: '@sutdtaal',
        photo: taal,
        description: 'Join us at 7.55pm to enjoy Taal’s Indian dance. We are a group of dancers who would like to spread the joy of learning different forms of Indian dance. At Night Fiesta, we will be dancing to Bujji- Hip-hop & Jalebi Baby- Hip-hop plus Banghra. Follow us on Instagram @sutdtaal.',
    },
    {
        name: 'Vocomotives (Acapella)',
        url: 'https://instagram.com/sutdvocomotives',
        instagram: '@sutdvocomotives',
        photo: voco,
        description: 'Join us at 7.10pm to enjoy Vocomotive Club’s performance. Vocomotives is SUTD\'s resident acapella singing group. They are a close-knit group of 20 passionate singers who come together to have fun while becoming better singers and beatboxers. They love singing a wide variety of pop songs, ranging from classics - like God only Knows - to the hits - like Pentatonix\'s Daft Punk. At Night Fiesta, we will be performing 2 songs from Pentatonix, Daft Punk Medley & Love Again. Follow us on Instagram @sutdvocomotives.',
    },
    {
        name: 'Drama: Set 3',
        url: 'https://instagram.com/sutddrama',
        instagram: '@sutddrama',
        photo: drama,
        description: 'Join us at 8.10pm to enjoy Drama Club’s third skit: Descendants of the eunuch admiral by Ku Pao Kun. Drama club is one that does monologues, plays and other theatre performances as well as the backend aspect of drama At Night Fiesta, we will be performing monologues set in a party: An Actors Nightmare by Christopher Durag, Dags by Debra Oswald, Descendants of the eunuch admiral by Ku Pao Kun, Desert boy by Mojisola Adebayo. Follow us on Instagram @sutddrama.',
    },
    {
        name: 'Drama: Set 1',
        url: 'https://instagram.com/sutddrama',
        instagram: '@sutddrama',
        photo: drama,
        description: 'Join us at 7.20pm to enjoy Drama Club’s first skit: Actors Nightmare by Christopher Durag. Drama club is one that does monologues, plays and other theatre performances as well as the backend aspect of drama At Night Fiesta, we will be performing monologues set in a party: An Actors Nightmare by Christopher Durag, Dags by Debra Oswald, Descendants of the eunuch admiral by Ku Pao Kun, Desert boy by Mojisola Adebayo. Follow us on Instagram @sutddrama.',
    },
    {
        name: 'Dance DerivativeZ',
        url: 'https://instagram.com/sutd_ddz',
        instagram: '@sutd_ddz',
        photo: ddz,
        description: 'Join us at 8.15pm to enjoy Dance DerivativeZ’s performance. Established in 2012, DDZ is a dance club that trains in hip-hop foundations and encourages diversity with members dancing and exploring different styles. DDZ composes of mostly fresh dancers who began their dance journey here. We hope you enjoy the performance and we look forward to seeing you in SUTD. At Night Fiesta, we will be having a 3v3 freestyle exhibition battle to showcase the dancers’ unique movement and their interpretation of the music. As the dancers come together with their tags and combos, you can expect to see interesting exchanges between both side. Follow us on Instagram @sutd_ddz.',
    },
    {
        name: 'Wind Ensemble',
        url: 'https://instagram.com/sutd_winds',
        instagram: '@sutd_winds',
        photo: winds,
        description: 'Join us at 7.25pm to enjoy Wind Ensemble Club’s performance. Wind Ensemble is a club for wind instrument and percussion players to jam and bond over pieces of various genres. We are also open to learn new pieces and we welcome musicians of all skill levels to join us! At Night Fiesta, we will be performing 3 songs: 1. Disco Lives (by: Johnnie Vinson) - Stayin Alive (by:Bee Gees) & I will survive (by: Gloria Gaynor) & Y.M.C.A (by: The Village People) 2. Michael Jackson Hit Mix (by: Johnnie Vinson) - Billie Jean (by: Michael Jackson) & Beat it (by: Michael Jackson) & Bad (by: Michael Jackson) & Thriller (by: Michael Jackson) 3. Friend Like Me (by: Alan Menken) Follow us on Instagram @sutd_winds.',
    },
    {
        name: 'Bands',
        url: 'https://instagram.com/sutdbands',
        instagram: '@sutdbands',
        photo: bands,
        description: 'Join us at 8.50pm to enjoy the performance brought by 2 Bands, Manners and The Foreigners. A wise man once rewarded a Million Dollars to anyone who can give a answer that satisfy his question. The Million Dollar question was: "What Maketh a Man?" Well if you would like to find out, we are The MAN-ners and we will enlighten you with the answer to the Million Dollar Question! They will be performing We Don\'t Talk Anymore (by Charlie Puth and Selena Gomez), Blinding Lights (by The Weekend) and A Million Dreams (from The Greatest Show Man). I\'m sure you\'ve seen The Foreigners around before. They have Jeremy playing the drums, Raymond on the guitar, Natthan on the sax, and Julia on the bass. They\'re here to jazz up your night, including an original written by Natthan! They will be performing It\'s Time (by Imagine Dragons), Attention (by Charlie Puth), Natthan original and As it was (a Jazz cover). Follow us on Instagram @sutdbands.',
    },
    {
        name: 'Ballroom Dancing',
        url: 'https://instagram.com/sutdballroom',
        instagram: '@sutdballroom',
        photo: ballroom,
        description: 'Join us at 7.40pm to enjoy Ballroom Dancing Club’s performance. SUTD Ballroom Dancing started in 2015 and has been practicing standard ballroom ever since. The club does all five dances in standard ballroom: waltz, tango, Viennese waltz, slow foxtrot and quickstep, and the members are given regular opportunities to take part in international competitions. At Night Fiesta, we will be dancing to Never Gonna Wake You Up (by Avicii & Rick Astley), Mambo No. 5 (A little Bit of ...) (by Loug Bega) and Rasputin (by Boney M.). Follow us on Instagram @sutdballroom.',
    },
    {
        name: 'Drama: Set 4',
        url: 'https://instagram.com/sutddrama',
        instagram: '@sutddrama',
        photo: drama,
        description: 'Join us at 9.20pm to enjoy Drama Club’s final skit: Soldier boy by Mojisola Adebayo. Drama club is one that does monologues, plays and other theatre performances as well as the backend aspect of drama At Night Fiesta, we will be performing monologues set in a party: An Actors Nightmare by Christopher Durag, Dags by Debra Oswald, Descendants of the eunuch admiral by Ku Pao Kun, Desert boy by Mojisola Adebayo. Follow us on Instagram @sutddrama.',
    },
    {
        name: 'Drama: Set 2',
        url: 'https://instagram.com/sutddrama',
        instagram: '@sutddrama',
        photo: drama,
        description: 'Join us at 7.45pm to enjoy Drama Club’s second skit: Dags by Debra Oswald. Drama club is one that does monologues, plays and other theatre performances as well as the backend aspect of drama At Night Fiesta, we will be performing monologues set in a party: An Actors Nightmare by Christopher Durag, Dags by Debra Oswald, Descendants of the eunuch admiral by Ku Pao Kun, Desert boy by Mojisola Adebayo. Follow us on Instagram @sutddrama.',
    },
    {
        name: 'Scratch (DJ) 2',
        url: 'https://instagram.com/sutdscratch',
        instagram: '@sutdscratch',
        photo: scratch,
        description: 'Ending the night is Scratch, our very ownDJing, electronic music appreciation¸ live mixing of a lot of different genres. And maybe a bit of electronic music production. Rave to our funky theme at Night Fiesta! Follow us on Instagram @sutdscratch.',
    },
    {
        name: 'FUNKtion',
        url: 'https://instagram.com/sutd_funktion',
        instagram: '@sutd_funktion',
        photo: funktion,
        description: 'Join us at 7.50pm to enjoy FUNKtion Club’s dance. FUNKtion is a fifth row which we train in Funkstyle dance, mainly locking and popping! We are excited to showcase our commitment to this genre of dance! The music is a mashup put together by our own dancers. At Night Fiesta, we will be dancing to a mixture of songs like 82.99 FM (by Macross), 13013 (by MOFAK), GTA San Andreas theme (by Michael hunter), Pac-Man remix (by Joe Monday), Death by glamour (by Toby Fox) and Tetris remix (by Dabrozz). Follow us on Instagram @sutd_funktion.',
    },
]

export default function NightFiesta() {
    const [show, setShow] = useState(false)
    const sectionRefs = [useRef(null), useRef(null), useRef(null), useRef(null), useRef(null), useRef(null), useRef(null), useRef(null)];

  useEffect(() => {
    const observers = sectionRefs.map((ref) => {
      return new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
                  ref.current.classList.add(`${styles.fadeIn2}`);
          }
        },
        { threshold: 0.5 } // intersection threshold
      );
    });

    observers.forEach((observer, i) => {
      observer.observe(sectionRefs[i].current);
    });

    // cleanup function to disconnect observers on unmount
    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

    useEffect(() => {
    setShow(true);
  }, []);



    return(
        <>
            {/* eslint-disable-next-line @next/next/no-script-component-in-head */}
            <Head>
                <meta charSet="utf-8" />
                <title>Night Fiesta</title>
                <link rel="canonical" href="https://root.sutd.edu.sg/night-fiesta"/>
                <Script async defer src="https://maps.googleapis.com/maps/api/js?key=%REACT_APP_NEXT_PUBLIC_API_KEY%&callback=initMap"></Script>
            </Head>
            <body className="container-fluid">
                {/*Navi bar*/}
                {/*Top section*/}
                <section id='header' className='bg-header-nightfiesta bg-cover bg-no-repeat
                 md:h-auto h-full bg-center text-center md:pb-[10vw]'>
                    <div className={`${styles.headerNightFiesta} ${show ? styles.fadeTopRight : ""}`}>
                        <div className='absolute hidden md:block right-0 top-32 w-[14.5vw]'>
                            <Image loading="eager" src={headertopright} layout='responsive'/>
                        </div>
                    </div>
                    <NightFiestaNavigation/>
                    <div className='md:relative inline-block w-2/3 rounded-2xl backdrop-blur text-center font-extrabold md:mb-0 mb-20'>
                        <div className={`${styles.headerNightFiesta} ${show ? styles.fadeTopLeft : ""}`}>
                            <div className='absolute hidden md:block -left-14 -top-10 w-[8vw]'>
                                <Image loading="eager" src={headertopleft} layout='responsive'/>
                            </div>
                        </div>
                        <div className={`${styles.headerNightFiesta} ${show ? styles.fadeIn1 : ""}`}>
                            <div className='w-10/12 mx-auto md:pt-14 pt-8'>
                                <Image loading="eager" alt='nightfiesta' src={nightfiesta}/>
                            </div>
                        </div>
                        <div className={`${styles.headerNightFiesta} ${show ? styles.fadeIn2 : ""}`}>
                            <div className='w-6/12 mx-auto'>
                                <Image loading="eager" alt='ultraviolit' src={ultraviolit}/>
                            </div>
                        </div>
                        <div className={`${styles.headerNightFiesta} ${show ? styles.fadeIn3 : ""}`}>
                            <h1 className='text-white text-[2vw] md:text-[1.5vw] font-poppins font-bold'>10 March 2023  6-10pm @ Campus Centre</h1>
                        </div>
                        <div className={`${styles.headerNightFiesta} ${show ? styles.fadeIn4 : ""}`}>
                            <h1 className='pb-4 text-white text-[2vw] md:text-[1.5vw] font-poppins font-bold'>Singapore University of Technology and Design (SUTD)</h1>
                         </div>
                        <div className={`${styles.headerNightFiesta} ${show ? styles.fadeIn5 : ""}`}>
                            <div className='md:pb-14 pb-6 w-[30vw] mx-auto flex flex-row justify-center'>
                                <a href='https://instagram.com/sutdlife' target='_blank' rel="noopener noreferrer">
                                   <div className='hidden md:block w-[22vw]'>
                                        <Image loading="eager" alt='instagram-icon' src={igicon1} layout='responsive'/>
                                    </div>
                                    <div className='md:hidden w-[8vw]'>
                                        <Image loading="eager" alt='instagram-icon' src={igicon2} layout='responsive'/>
                                    </div>
                                </a>
                            </div>
                        </div>
                        <div className={`${styles.headerNightFiesta} ${show ? styles.fadeBottomRight : ""}`}>
                            <div className='absolute hidden md:block -right-10 -bottom-16 w-[10.5vw]'>
                                <Image loading="eager" src={headerbottomright} layout='responsive'/>
                            </div>
                        </div>
                    </div>
                    <div className={`${styles.headerNightFiesta} ${show ? styles.fadeBottomLeft : ""}`}>
                        <div className='absolute hidden md:block left-0 bottom-32 w-[14.5vw]'>
                            <Image loading="eager" src={headerbottomleft} layout='responsive'/>
                        </div>
                    </div>
                    {/*<div className='pb-24 md:hidden'>*/}

                    {/*</div>*/}
                    {/*Old code*/}
                    {/* <Image alt='night fiesta header' src={header} fill/> */}
            {/*        <div className='relative md:hidden'>*/}
            {/*            <Image alt='header' src={header} width='100%' height='100' layout='responsive'*/}
            {/*objectFit='cover'/>*/}
            {/*        </div>*/}
            {/*        <div className='relative hidden md:block'>*/}
            {/*            <Image alt='header' src={header} layout='responsive'/>*/}
            {/*        </div>*/}
                </section>
                <section id='event-map' className='relative bg-eventmap-nightfiesta
                bg-cover bg-no-repeat bg-center md:h-auto h-full text-center md:text-left' >
                        <div className='absolute hidden md:block top-0 right-0 w-[12vw]'>
                            <Image loading="eager" alt='shape-icon' src={eventmaptopright} layout='responsive'/>
                        </div>
                    <div className={'opacity-0'} ref={sectionRefs[0]}>
                        <h1 className='md:pl-14 md:text-[6vw] pl-0 pt-8 inline-block md:font-blanka
                         font-bigshoulder font-extrabold text-[#b094c6] text-[9vw]'>
                            EVENT MAP
                        </h1>
                        <div className='flex md:flex-row flex-col md:justify-around gap-2 md:pt-8'>
                            <div className='md:w-6/12 px-10 sm:w-screen py-4 w-full md:pr-0 md:pl-5 md:pt-0'>
                                <Image loading="eager" alt='map' src={map}/>
                            </div>
                            <div className='md:w-5/12 md:-translate-y-8 mx-4
                            lg:translate-y-0 rounded-lg backdrop-blur md:px-0 py-4 mb-6'>
                               <div className='md:text-[2.3vw] text-center font-bigshoulder font-bold text-[#FF57F8] text-[5vw] lg:leading-10 leading-8'>
                                    <h1>BOOTHS BY STUDENT ORGANISATIONS</h1>
                               </div>
                                <div className='grid grid-cols-2 md:gap-2 gap-4 lg:gap-4 pt-4 mx-4'>
                               {BoothsData.map((booths) => {
                                    return (
                                        // eslint-disable-next-line react/jsx-key
                                        <BoothModal booth={booths.name} url={booths.url} igtag={booths.instagram} photo={booths.photo} description={booths.description}/>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                </section >
                <section id='performance' className='relative bg-perfsched-nightfiesta
                bg-cover bg-no-repeat bg-center md:h-auto h-full text-center md:text-left lg:pb-[2vw]'>
                        <div className='absolute hidden md:block -top-6 right-14 w-[12vw]'>
                            <Image loading="eager" alt='shape-icon' src={perfschedtopright} layout='responsive'/>
                        </div>
                        {/*<div className='relative'>*/}
                        {/*    <div className='hidden md:block'>*/}
                        {/*        <Image alt='performance' layout='responsive' src={perf_sched}/>*/}
                        {/*    </div>*/}
                        {/*    <div className='md:hidden'>*/}
                        {/*        <Image alt='performance' width='100%' height="160" layout='responsive'*/}
                        {/*               objectFit='cover' src={perf_sched}/>*/}
                        {/*    </div>*/}
                        {/*    <div className=' md:left-16 md:text-left md:translate-x-0 text-center*/}
                        {/*     left-1/2 top-10 text-center -translate-x-1/2 w-3/4'>*/}
                    <div className={'opacity-0'} ref={sectionRefs[1]}>
                        <h1 className='md:pl-14 md:text-[5vw] pl-0 pt-8 inline-block md:font-blanka font-bigshoulder font-extrabold text-[#b094c6] text-[8.5vw]'>
                            PERFORMANCE SCHEDULE
                        </h1>
                        <div className='flex md:flex-row flex-col md:justify-around gap-2 md:pt-14'>
                            <div className='w-6/12 hidden md:block pl-10 pt-0 pr-0'>
                                <Image loading="eager" alt='map' src={map}/>
                            </div>
                            <div className='md:w-5/12 md:text-left py-6 md:py-4 md:-translate-y-4 translate-y-0 grid grid-cols-2 gap-3 rounded-lg
                            backdrop-blur md:pt-0 px-4 mx-4 text-center mb-6'>
                                <div className='text-center col-span-2 font-bold font-bigshoulder text-[#FF57F8] md:text-[2.3vw]
                                text-[4vw]'>
                                    <h1>6.30PM - 9.30PM @ GROUND & ELEVATED STAGE</h1>
                                </div>
                                {PerformanceData.map((performance) => {
                                return (
                                    // eslint-disable-next-line react/jsx-key
                                <div className=''>
                                    <BoothModal booth={performance.name} url={performance.url} igtag={performance.instagram} photo={performance.photo} description={performance.description}/>
                                </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                    <div className='absolute hidden md:block bottom-0 right-0 w-[9vw]'>
                        <Image loading="eager" alt='shape-icon' src={perfschedbottomright} layout='responsive'/>
                    </div>
                </section>
                <section id='team' className='relative bg-team-nightfiesta
                bg-cover bg-no-repeat bg-center md:h-auto h-full text-center md:text-left pb-10'>
                    <div className='absolute hidden md:block top-0 right-0 w-[9vw]'>
                        <Image loading="eager" alt='shape-icon' src={teamtopright} layout='responsive'/>
                    </div>
                    <div className={'opacity-0'} ref={sectionRefs[2]}>
                        <h1 className='md:pl-14 md:text-[5vw] pl-0 py-8 inline-block md:font-blanka font-bigshoulder font-extrabold text-[#b094c6] text-[8.5vw]'>
                            OUR TEAM
                        </h1>
                        <div className='flex flex-wrap md:mx-[12vw] pb-0 justify-center gap-2 md:gap-3 '>
                            {teampics.map((team) => {
                                return (
                                    // eslint-disable-next-line react/jsx-key
                                    <div className='group relative w-1/4 text-center'>
                                        <div className='group-hover:opacity-70 duration-75'>
                                            <Image loading="eager" alt='team' src={team.photo}/>
                                        </div>
                                        <h1 className='duration-75 opacity-0 group-hover:opacity-100
                                        -translate-x-1/2 -translate-y-1/2 text-white font-bold font-poppins
                                        text-[1.5vw] absolute top-1/2 left-1/2
                                        '>{team.title}
                                            {team.members.map((member) => {
                                                return (
                                                    // eslint-disable-next-line react/jsx-key
                                            <h2 className='md:text-[0.8vw] text-[1vw] font-bold font-poppins leading-tight'>{member}</h2>
                                                    )})}
                                        </h1>
                                    </div>
                                );
                            })}
                            </div>
                    </div>
                </section>
                 <section id='throwback' className='relative bg-throwback-nightfiesta
                bg-cover bg-no-repeat bg-center md:h-auto h-full text-center md:text-left'>
                    {/*<div className='relative'>*/}
                    {/*    <div className='hidden md:block'>*/}
                    {/*        <Image alt='throwback' src={throwback} layout='responsive'/>*/}
                    {/*    </div>*/}
                    {/*    <div className='md:hidden'>*/}
                    {/*        <Image alt='throwback' src={throwback} layout='responsive' objectFit='cover' width='100%' height='70'/>*/}
                    {/*    </div>*/}
                     <div className={'opacity-0'} ref={sectionRefs[3]}>
                        <h1 className='md:pl-14 md:text-[5vw] pl-0 py-8 inline-block md:font-blanka font-bigshoulder font-extrabold text-[#b094c6] text-[6.5vw]'>
                            THROWBACK TO 2019...
                        </h1>
                        <div className='w-10/12 h-2/3 md:h-[50vw] mx-auto pb-20'>
                            <iframe width="100%" height="100%" src="https://tube.rvere.com/embed?v=TcOmMyEjLEc"
                                    title="Night Fiesta 2019"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    allowFullScreen></iframe>
                        </div>
                     </div>
                 </section>
                <section id='direction' className='relative bg-direction-nightfiesta
                bg-cover bg-no-repeat bg-center md:h-auto h-full pt-10 pb-10'>
                        {/*<div className='hidden md:block'>*/}
                        {/*    <Image alt='direction' src={direction} layout='responsive'/>*/}
                        {/*</div>*/}
                        {/*<div className='md:hidden'>*/}
                        {/*    <Image alt='direction' src={direction} layout='responsive' width='100%' height='125' objectFit='cover'/>*/}
                        {/*</div>*/}
                   <div className={'opacity-0'} ref={sectionRefs[4]}>
                        <div className='md:w-10/12 w-11/12 font-poppins backdrop-blur rounded-xl mx-auto px-10 pb-8 md:my-0'>
                            <h1 className='text-center md:font-blanka font-bigshoulder font-extrabold text-[#b094c6] md:text-[4.5vw] text-[7vw]'>
                                HOW TO GET TO SUTD
                            </h1>
                            <h1 className='font-bold text-[#FF57F8] md:text-[2.5vw] text-[3.5vw]'>
                                By Train
                            </h1>
                            <h1 className='text-white md:text-[2vw] text-[3vw]'>
                                Alight at:
                            </h1>
                            <ol className='text-white md:text-[2vw] text-[4vw] list-decimal pl-8 lg:leading-normal leading-tight'>
                                <li>Upper Changi MRT Station (DT34) and take Exit E – you will be led directly into our campus</li>
                                <li>Expo MRT Station (DT35 / CG1) and walk to our campus – along Changi South Avenue 1 in the direction of Max Pavilion/Somapah Road</li>
                            </ol>
                             <h1 className='font-bold text-[#FF57F8] md:text-[2.5vw] text-[3.5vw]'>
                                By Bus
                            </h1>
                            <h1 className='text-white md:text-[2vw] text-[3vw]'>
                                Alight at one of the bus stops along Somapah Road and walk to our Campus:
                            </h1>
                            <ol className='text-white md:text-[2vw] text-[4vw] list-disc pl-8 lg:leading-normal leading-tight'>
                                <li>B96449: SUTD. Service No: 20</li>
                                <li>B96441: Opposite SUTD. Service No: 20</li>
                            </ol>
                            <h1 className='text-white md:text-[2vw] text-[3vw]'>
                                Alight at one of the bus stops along Upper Changi Road East and walk to our Campus:
                            </h1>
                            <ol className='text-white md:text-[2vw] text-[4vw] list-disc pl-8 lg:leading-normal leading-tight'>
                                <li>B96041: Upper Changi Station/Opp SUTD. Service No: 2, 5, 24</li>
                                <li>B96049: Upper Changi Station/SUTD. Service No: 2, 5, 24</li>
                            </ol>
                        </div>
                   </div>
                </section>
                <section id='credits' className='relative bg-credit-nightfiesta
                bg-cover bg-no-repeat bg-center md:h-auto h-full text-center pb-10'>
                    {/*<div className='hidden md:block'>*/}
                    {/*    <Image alt='credits' src={credit} layout='responsive'/>*/}
                    {/*</div>*/}
                    {/*<div className='md:hidden'>*/}
                    {/*    <Image alt='credits' src={credit} layout='responsive' objectFit='cover' width='100%' height='100'/>*/}
                    {/*</div>*/}
                    <div className={'opacity-0'} ref={sectionRefs[5]}>
                        <h1 className='md:pl-14 md:text-[4.5vw] pl-0 md:py-12 py-4 md:font-blanka font-bigshoulder font-extrabold text-[#b094c6] text-[6.5vw]'>
                            BROUGHT TO YOU BY
                        </h1>
                        <div className='hidden md:block w-1/5 mx-auto md:block rounded-xl mx-auto p-10'>
                            <Image src={rootlogo} loading="eager" layout='responsive'/>
                        </div>
                        <div className='w-1/2 mx-auto md:hidden rounded-lg mx-auto p-10'>
                            <Image src={rootlogo} loading="eager" layout='responsive'/>
                        </div>
                    </div>
                    <div className={'opacity-0'} ref={sectionRefs[6]}>
                        <h1 className='md:pl-14 md:text-[4.5vw] md:py-12 pt-6 inline-block md:font-blanka font-bigshoulder font-extrabold text-[#b094c6] text-[6.5vw]'>
                            CURATED BY
                        </h1>
                        <div className='hidden md:block bg-white w-11/12 rounded-lg mx-auto p-10'>
                            <Image src={logos} loading="eager" layout='responsive'/>
                        </div>
                        <div className='md:hidden bg-white w-11/12 rounded-lg pb-0 mx-auto p-4 mt-6'>
                            <Image src={logosmobile} loading="eager" layout='responsive'/>
                        </div>
                    </div>
                    <div className={'opacity-0'} ref={sectionRefs[7]}>
                        <h1 className='md:pl-14 md:text-[4.5vw] md:py-12 pt-6 inline-block md:font-blanka font-bigshoulder font-extrabold text-[#b094c6] text-[6.5vw]'>
                            In Collaboration with:
                        </h1>
                        <div className='w-full mx-auto w-11/12 md:text-[2vw] text-[5vw] grid bg-white rounded-xl md:grid-cols-2 grid-cols-1 backdrop-blur text-center md:gap-14 gap-4 lg:gap-4 mt-4 py-4 mb-14 px-6'>
                            <h1 className='font-medium font-bigshoulder p-2 rounded-xl tracking-wider text-[black] font-extrabold'>Office of Student Life</h1>
                            <h1 className='font-medium font-bigshoulder p-2 rounded-xl tracking-wider text-[black] font-extrabold'>Admission Office</h1>
                            <h1 className='font-medium font-bigshoulder p-2 rounded-xl tracking-wider text-[black] font-extrabold'>Office of Marketing and Communications</h1>
                            <h1 className='font-medium font-bigshoulder p-2 rounded-xl tracking-wider text-[black] font-extrabold'>Office of Campus Infrastructure and Facilities</h1>
                        </div>
                    </div>
                </section>
                {/*<div className='absolute'></div>*/}
                {/*     <div className='absolute -left-16 top-5 w-[10vw]'>*/}
                {/*        <Image src={ellipse1}/>*/}
                {/*     </div>*/}
                {/*    <div className='absolute -right-[5vw] -bottom-[3.8vw] w-[11vw]'>*/}
                {/*        <Image src={polygon1}/>*/}
                {/*    </div>*/}
                {/*    <section className='relative inline-block*/}
                {/*     mt-20 text-center backdrop-blur-lg'>*/}
                {/*        <Image layout='fill' src={banner}/>*/}
                {/*        <div className='inline-block w-2/3 pt-28'>*/}
                {/*            <Image src={uv}/>*/}
                {/*        </div>*/}
                {/*        <h1 className='relative inline-block font-extrabold text-white text-[5.5vw] pt-24 pb-32'>NIGHT FIESTA 2023</h1>*/}
                {/*    </section>*/}
                {/*</div>*/}
                {/*<div className='absolute right-0 top-16 w-[15vw]'>*/}
                {/*    <Image src={ellipse2}/>*/}
                {/*</div>*/}
                {/*<div className='absolute -left-0 bottom-28 w-[12vw]'>*/}
                {/*    <Image src={ellipse3}/>*/}
                {/*</div>*/}
                {/*Highlight section*/}
                {/*    <section id='highlights' className='text-center justify-center pt-40 lg:pt-60 xl:pt-80 2xl:pt-100 pb-28'>*/}
                {/*        <h2 className='font-extrabold text-[#FF57F8] text-[5vw]'>HIGHLIGHTS</h2>*/}
                {/*        <div className='flex flex-wrap w-2/3 md:w-11/12 lg:py-20 xl:py-32 2xl:py-48 md:gap-16 lg:gap-20 xl:gap-32 2xl:gap-60 justify-center*/}
                {/*         gap-10 pt-16 mx-auto'>*/}
                {/*            {highlights.map(highlight => (*/}
                {/*                // eslint-disable-next-line react/jsx-key*/}
                {/*            <Image alt='highlights' className='object-scale-down' src={highlight}/>*/}
                {/*                ))}*/}
                {/*        </div>*/}
                {/*    </section>*/}
                {/*    /!*Interactive map*!/*/}
                {/*    <section id='map' className='flex md:flex-row flex-col-reverse gap-10 md:m-0'>*/}
                {/*        <div className='md:w-7/12 w-full px-4 md:px-10 mx-auto pt-10'>*/}
                {/*            <Image alt='map' src={map} layout='responsive'/>*/}
                {/*        </div>*/}
                {/*        <div className='md:w-4/12 w-full flex flex-col-reverse md:flex-col mx-auto md:m-0'>*/}
                {/*            <div className='container relative w-fit mx-auto h-full'>*/}
                {/*                <div className='bg-cover w-full md:w-fit px-6'>*/}
                {/*                    <Image alt='booth box' src={select_booth}/>*/}
                {/*                </div>*/}
                {/*                <div className='text-center w-full'>*/}
                {/*                    <h2 className='absolute pt-2 md:pt-6 top-0 left-1/2 -translate-x-1/2 tracking-widest*/}
                {/*                    font-bold text-[#FF57F8] text-1vw md:text-[1.8vw]'>Select Booths</h2>*/}
                {/*                    <div className='flex flex-wrap md:flex-wrap w-9/12 md:7/12 justify-around gap-x-1*/}
                {/*                    md:gap-x-10 gap-y-6 pt-10 mb-18 md:pt-10 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>*/}
                {/*                        {BoothsData.map((booths, booth_number) => {*/}
                {/*                        return (*/}
                {/*                            // eslint-disable-next-line react/jsx-key*/}
                {/*                        <BoothModal words={true} lat={booths.lat} lng={booths.lng}*/}
                {/*                                    booth={booth_number + 1} photo={booths.photo} description={booths.description}/>*/}
                {/*                            );*/}
                {/*                        })}*/}
                {/*                    </div>*/}
                {/*                </div>*/}
                {/*            </div>*/}
                {/*            <div className='font-extrabold text-[#FF57F8] flex flex-wrap h-full mx-auto gap-4 md:gap-0'>*/}
                {/*                <h1 className='tracking-tight leading-none mx-auto md:pt-20 text-[12vw] md:text-[5vw] md:m-0'>INTERACTIVE</h1>*/}
                {/*                <h1 className='leading-[7rem] mx-auto md:pt-2 text-[12vw] md:text-[7.5vw] md:m-0'>MAP</h1>*/}
                {/*            </div>*/}
                {/*        </div>*/}
                {/*    </section>*/}
                {/*    <section id='performance' className='pt-20 md:pt-40 lg:pt-60 xl:pt-80'>*/}
                {/*        <h2 className='font-extrabold text-[#FF57F8] text-[5vw] text-center '>PERFORMANCE LINEUP</h2>*/}
                {/*        <div className='hidden md:grid grid-cols-5 gap-4 pt-14 lg:pt-20 xl:pt-32 2xl:pt-48 lg:gap-10 xl:gap-16 2xl:gap-20'>*/}
                {/*            <div className='pl-16 col-span-3'>*/}
                {/*                <div className='group relative'>*/}
                {/*                    <div className='hover:opacity-70 duration-75'>*/}
                {/*                        <Image alt='perf lineup photo' layout='responsive' src={perf_lineup1}/>*/}
                {/*                    </div>*/}
                {/*                        <h1 className='duration-75 opacity-0 group-hover:opacity-100 -translate-x-1/2 -translate-y-1/2*/}
                {/*                         text-white font-montserrat font-extrabold text-[3vw] absolute top-1/2 left-1/2'>BANDS 7pm</h1>*/}
                {/*                </div>*/}
                {/*                <div className='group relative pt-4 lg:pt-4 xl:pt-8 2xl:pt-16'>*/}
                {/*                    <div className='hover:opacity-70 duration-75'>*/}
                {/*                        <Image alt='perf lineup photo' layout='responsive'*/}
                {/*                        src={perf_lineup3}/>*/}
                {/*                    </div>*/}
                {/*                    <h1 className='duration-75 opacity-0 group-hover:opacity-100 -translate-x-1/2 -translate-y-1/2*/}
                {/*                    text-white font-montserrat font-extrabold text-[3vw] absolute top-1/2 left-1/2'>DRAMA 8pm</h1>*/}
                {/*                </div>*/}
                {/*            </div>*/}
                {/*            <div className='pr-12 col-span-2'>*/}
                {/*                <div className='group relative text-center'>*/}
                {/*                    <div className='group-hover:opacity-70 duration-75'>*/}
                {/*                        <Image alt='perf lineup photo' layout='responsive' src={perf_lineup2}/>*/}
                {/*                    </div>*/}
                {/*                     <h1 className='duration-75 opacity-0 group-hover:opacity-100 -translate-x-1/2 -translate-y-1/2*/}
                {/*                    text-white font-montserrat font-extrabold text-[3vw] absolute top-1/2 left-1/2'>DDZ 7.20pm</h1>*/}
                {/*                </div>*/}
                {/*                <div className='group relative pt-4 text-center lg:pt-4 xl:pt-8 2xl:pt-16'>*/}
                {/*                    <div className='group-hover:opacity-70 duration-75'>*/}
                {/*                        <Image alt='perf lineup photo' layout='responsive' src={perf_lineup4}/>*/}
                {/*                    </div>*/}
                {/*                     <h1 className='duration-75 opacity-0 group-hover:opacity-100 -translate-x-1/2 -translate-y-1/2*/}
                {/*                    text-white font-montserrat font-extrabold text-[3vw] absolute top-1/2 left-1/2'>SCRATCH 8.20pm</h1>*/}
                {/*                </div>*/}
                {/*            </div>*/}
                {/*        </div>*/}
                {/*        <div className='flex flex-wrap w-3/4 md:hidden justify-center gap-10 pt-16 mx-auto'>*/}
                {/*            <Image alt='perf lineup photo' src={perf_lineup1}/>*/}
                {/*            <Image alt='perf lineup photo' src={perf_lineup2}/>*/}
                {/*            <Image alt='perf lineup photo'*/}
                {/*                    src={perf_lineup3}/>*/}
                {/*            <Image alt='perf lineup photo' src={perf_lineup4}/>*/}
                {/*        </div>*/}
                {/*    </section>*/}
                {/*    <section id='photo-gallery' className='relative pt-20 md:pt-40 lg:pt-50 xl:pt-60'>*/}
                {/*         <div className='absolute top-20 left-0 inline-block w-[10vw]'>*/}
                {/*            <Image alt='shape decoration' src={ellipse4}/>*/}
                {/*         </div>*/}
                {/*        <h2 className='font-extrabold text-[#FF57F8] text-[5vw] text-center'>PAST YEAR NIGHT FIESTA</h2>*/}
                {/*        <div className='justify-center lg:pt-10 xl:pt-16 2xl:pt-24'>*/}
                {/*            <Carousel/>*/}
                {/*        </div>*/}
                {/*        <div className='text-center pt-10 md:hidden'>*/}
                {/*            <h2 className='font-bold text-[#FF57F8] text-[4vw]'>Swipe to see more photos</h2>*/}
                {/*        </div>*/}
                {/*    </section>*/}
                {/*    <section id='team' className='pt-[5rem] sm-[7rem] md:pt-[10rem] relative'>*/}
                {/*        <h2 className='font-extrabold text-[#FF57F8] text-[5vw] text-center'>OUR TEAM</h2>*/}
                {/*        <div className='grid grid-cols-4 m-auto w-3/4 sm:w-3/5 md:w-3/5 lg:w-3/5 gap-16 xl:gap-32 pt-10 pb-24 justify-around'>*/}
                {/*            {teampics.map(team_pic => (*/}
                {/*                // eslint-disable-next-line react/jsx-key*/}
                {/*            <div className='col-span-1 w-full m-auto'>*/}
                {/*                <Image alt='team pics' src={team_pic}/>*/}
                {/*            </div>*/}
                {/*                ))}*/}
                {/*        </div>*/}
                {/*        <div className='hidden md:absolute right-24 bottom-14 w-[10vw]'>*/}
                {/*            <Image alt='shape decoration' src={polygon2}/>*/}
                {/*        </div>*/}
                {/*    </section>*/}
            </body>
        </>
        )
}
