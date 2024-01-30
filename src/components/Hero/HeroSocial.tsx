import { GitHub, LinkedIn, X } from '@mui/icons-material';
import Link from 'next/link';
import type { FC } from 'react';

interface HeroSocialProps {}

const HeroSocial: FC<HeroSocialProps> = ({}) => {
        return (
            <main className="">
                <div className="flex flex-col items-center gap-10">
                    <button >
                        <Link href={'https://twitter.com/nmanagi22'}>
                        <X sx={{color:"white", fontSize:"large"}}/>
                        </Link>
                    </button>

                    <button>
                        <Link href={'https://www.linkedin.com/in/musa-umaru-470a8a230/'}>
                        <LinkedIn  sx={{color:"white", fontSize:"large"}}/>
                        </Link>
                    </button>
                    <button>
                        <Link href={'https://github.com/musa108'}>
                        <GitHub  sx={{color:"white", fontSize:"large"}}/>
                        </Link>
                    </button>
                </div>
            </main>
        );
}
export default HeroSocial;