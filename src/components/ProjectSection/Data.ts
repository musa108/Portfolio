import centralMusic from '@/assets/images/CentralMusic.png'
import logo from '@/assets/images/Logo.png'
import solfinance from '@/assets/images/Solfinance.png'
import heaalthCare from '@/assets/images/healthCare.png'
import Gdlive from '@/assets/images/Gdlive.png'




interface project {
    id: number
    image: any 
    name: string
    Link:string
   
}

export const projects:project[] = [
     { 
        id:1,
        image:logo,
        name: "LOGO",
        Link:"https://logo-blush.vercel.app/",
     },
     { 
        id:2,
        image:solfinance,
        name: "SOLFINANCE",
        Link:"https://solfinance.netlify.app/",
      },
     { 
        id:3,
        image:heaalthCare,
        name: "HEALTH CARE",
        Link:"https://health-care-app-five.vercel.app/",
      
     },
     { 
        id:4,
        image:Gdlive,
        name: "GD LIVE",
        Link:"https://gdlive-app.vercel.app/",
      
     },
     { 
        id:5,
        image:centralMusic,
        name: "CENTRAL MUSIC",
        Link:"https://central-music.vercel.app/",
      
     }
]