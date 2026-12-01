// components/Header.js
import React from 'react';
import Image from 'next/image';
import { IconButton } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import XIcon from '@mui/icons-material/X';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import YouTubeIcon from '@mui/icons-material/YouTube';
import { useRouter } from 'next/router';

import { SITE_NAME, SITE_SOCIAL_LINKS } from '../../lib/pageMetadata.mjs';

const socialIcons = {
    Facebook: FacebookIcon,
    X: XIcon,
    Instagram: InstagramIcon,
    LinkedIn: LinkedInIcon,
    YouTube: YouTubeIcon,
};

function Header({ homeHeading = false }) {
    const router = useRouter();

    const handleGoHome = () => {
        router.push('/');
    };

    const logo = (
      <button type="button" className="logoButton" onClick={handleGoHome} aria-label="Anasayfaya git">
                        <Image
                            src="https://storage.ikon-x.com.tr/2024/02/tmmob.png"
                            alt="TMMOB Logo"
                            width={366}
                            height={90}
                            priority
                            quality={100}
                            sizes="(max-width: 960px) 280px, 366px"
                            style={{ width: '100%', height: 'auto', maxWidth: '100%' }}
                        />
                    </button>
    );

    return (
        <div className="headerBackground">
            <div className="site-shell headerShell">
                <div className="logo">
                    {homeHeading ? (
                      <h1 className="site-brand-heading" aria-label={SITE_NAME}>
                        <span className="visually-hidden">{SITE_NAME}</span>
                        {logo}
                      </h1>
                    ) : logo}
                </div>

                <div className="socialIcons">
                    {Object.entries(SITE_SOCIAL_LINKS).map(([label, href]) => {
                        const Icon = socialIcons[label];
                        return (
                            <IconButton
                                key={label}
                                component="a"
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={label}
                                color="inherit"
                                size="small"
                            >
                                <Icon />
                            </IconButton>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

export default Header;
