import { useEffect, useState } from 'react';
import Script from 'next/script';
import styles from '../../styles/Donate/Donate.module.css';
import HeaderNComponent from '../texts/HeaderNComponent';
import P from '../fonts/P';
import Image from 'next/image'
import theme from '../../styles/theme';
import { givebutterDonation, reportDonation } from '../../tools/reportDonation';

export default function DonationMasterForm({ headerText, secondaryText, secondaryAllign, color, widgetID, giveButterID }) {
    const [showApplePay, setShowApplePay] = useState(false);
    const [isDark, setisDark] = useState(true)

    useEffect(() => {
        if (window.ApplePaySession && ApplePaySession.canMakePayments()) {
            setShowApplePay(true);
        }

        if (color == theme.colors.WHITE) {
            setisDark(false);
        }
    }, []);

    // Messages from Givebutter's form (in a frame from givebutter.com).
    // 1. "donation.complete": the gift went through. Tag Manager is told right away, so the
    //    gift is counted even if the donor closes the tab before the thank-you page opens.
    // 2. "post_checkout.redirect" (the campaign's "Thank you page" setting, a few seconds
    //    later): go to the thank-you address. Our copy of the widget script predates that,
    //    so the request is handled here, the way Givebutter's own script does.
    useEffect(() => {
        let reported = '';
        const onMessage = (event) => {
            if (event.origin !== 'https://givebutter.com') return;
            const data = event.data;
            if (!data || typeof data !== 'object' || data.givebutter !== true) return;
            if (data.event === 'donation.complete') {
                const id = data.transactionId == null ? '' : String(data.transactionId).trim();
                if (!id) return;
                reportDonation(
                    id,
                    givebutterDonation({
                        dollars: Number.parseFloat(data.total),
                        frequency: typeof data.frequency === 'string' ? data.frequency.toLowerCase() : '',
                        campaign: typeof data.campaign?.code === 'string' ? data.campaign.code : '',
                    })
                );
                reported = id;
                return;
            }
            if (data.event !== 'post_checkout.redirect' || typeof data.redirectUrl !== 'string') return;
            try {
                const url = new URL(data.redirectUrl);
                if (url.protocol !== 'https:') return;
                // Tell the thank-you page this gift is already counted.
                if (reported && url.searchParams.get('gb_transaction') === reported) url.searchParams.set('gb_reported', '1');
                window.location.assign(url.href);
            } catch (e) {}
        };
        window.addEventListener('message', onMessage);
        return () => window.removeEventListener('message', onMessage);
    }, []);

    const handleApplePay = () => {
        window.open(`https://givebutter.com/${giveButterID}`, '_blank');
    };

    return (
        <>
            <Script
                src="/js/latest.umd.cjs?acct=ajjQbn3T6YpCI7Vx&p=other"
                strategy="lazyOnload"
                onLoad={() => console.log("📜 Modified Givebutter script loaded")}
            />
            <div className={styles.formContainer} id="donate">
                <HeaderNComponent
                    primaryHeaderText={headerText}
                    SecondaryComponent={<P color={color} text={secondaryText} />}
                    secondaryAllign={secondaryAllign}
                    color={color}
                />
                <div className={styles.paymentContainer}>
                    {showApplePay && (
                        <button
                            onClick={handleApplePay}
                            className={isDark ? styles.applePayButtonBlack : styles.applePayButtonWhite}
                        >
                            Donate with
                            <Image
                                src={isDark ? "/img/logos/apple-pay-logo-white.svg" : "/img/logos/apple-pay-logo-black.svg"}
                                alt="Apple Pay"
                                width={50}
                                height={30}
                                className={styles.applePayLogo}
                            />
                        </button>
                    )}
                    <div className={styles.giveButter}>
                        <givebutter-widget id={widgetID}></givebutter-widget>
                    </div>
                </div>
            </div>
        </>
    );
}
