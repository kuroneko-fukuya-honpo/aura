// 本家は新しいサイト（https://kuroneko-fukuya.com）だと、検索エンジンに伝える印（canonical）。
// 2027-01-02 すがわらさん「すぐに実施して」。画面に出るものは変わらない。頁の対応は src/honke.json（新しいサイトに無い頁は、今までどおり自分の住所）。
import React from 'react';
import Head from '@docusaurus/Head';
import {useLocation} from '@docusaurus/router';
import SiteMetadata from '@theme-original/SiteMetadata';
import honke from '@site/src/honke.json';

export default function SiteMetadataWrapper(props) {
  const {pathname} = useLocation();
  const to = honke[pathname] ?? honke[pathname.replace(/\/$/, '')];
  return (
    <>
      <SiteMetadata {...props} />
      {to && (
        <Head>
          <link rel="canonical" href={to} />
        </Head>
      )}
    </>
  );
}
