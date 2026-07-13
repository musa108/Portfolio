import suiSentinel from '@/assets/images/sui-sentinel.png'
import AgentTown from '@/assets/images/agent-town.png'
import olubadan from '@/assets/images/olubabdan.png'
import LinkStore from '@/assets/images/linkstore.png'
import Xpay from '@/assets/images/xpay.png'





interface project {
  id: number;
  image: any;
  name: string;
  Link: string;
  Description?: string;
}

export const projects: project[] = [
  {
    id: 1,
    image: olubadan,
    name: "OLUBADAN",
    Link: "https://www.olubadanofibadan.com/",
    Description: " The official website for the Olubadan of Ibadan.",
  },
  {
    id: 2,
    image: LinkStore,
    name: "LINKSTORE",
    Link: "https://linkstore-kswp.vercel.app/",
    Description: "linkstore is a platfform for nigerian social media vendors.",
  },
  {
    id: 3,
    image: Xpay,
    name: "XPAY",
    Link: "https://health-care-app-five.vercel.app/",
    Description: "Xpay is a smart wallet for students in nigeria",
  },
  {
    id: 4,
    image: AgentTown,
    name: "AGENT TOWN",
    Link: "https://agent-town-kappa.vercel.app/",
    Description: "AI agent simulation town",
  },
  {
    id: 5,
    image: suiSentinel,
    name: "SUI SENTINEL",
    Link: "https://sui-sentinel-mu.vercel.app/",
    Description: "Sui Sentinel is a comprehensive, AI-powered DeFi risk intelligence and on-chain compliance system designed for the Sui Blockchain. It acts as an autonomous guardian, monitoring on-chain activity, calculating risk metrics, proactively responding to threats in real-time, and permanently archiving audit reports to the Walrus Decentralised Storage Protocol.",
  },
];

