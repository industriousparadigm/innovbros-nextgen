import Head from "next/head"
import Image from "next/image"
import styles from "@/styles/Home.module.scss"
import { Cross as Hamburger } from "hamburger-react"
import { ReactNode, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/router"
import Menu from "./menu"

const siteName = "The Innovation Brothers"
const siteUrl = "https://innovbros.com"
const defaultDescription =
  "A team of innovators with complementary design and engineering experience, on a mission to create groundbreaking concepts and improve your innovation output."

type LayoutProps = {
  children: ReactNode
  title?: string
  description?: string
  image?: string
}

export default function Layout({
  children,
  title,
  description = defaultDescription,
  image = "/og-default.png",
}: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { asPath } = useRouter()

  const fullTitle = title ? `${title} | ${siteName}` : siteName
  const url = siteUrl + asPath.split(/[?#]/)[0]

  return (
    <>
      <Head>
        <title>{fullTitle}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="canonical" href={url} />
        <meta property="og:url" content={url} />
        <meta property="og:title" content={fullTitle} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={siteName} />
        <meta property="og:image" content={siteUrl + image} />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
      <div className={styles.site}>
        <header className={styles.header}>
          <div className={styles.logoContainer}>
            <Link href="/">
              <Image
                src="/theinnovationbrothers-logo-trimmy.png"
                alt="innovbros logo"
                fill
                sizes="200px"
                priority
              />
            </Link>
          </div>

          <Menu />
          <div className={styles.hamburger}>
            <Hamburger
              distance="lg"
              size={48}
              rounded
              toggled={menuOpen}
              toggle={setMenuOpen}
            />
          </div>
        </header>

        {menuOpen ? (
          <Menu mobile />
        ) : (
          <main className={styles.page}>{children}</main>
        )}

        <footer className={styles.footer}>
          <p>
            {`Copyright © ${new Date().getFullYear()} The Innovation Brothers`}
          </p>
          <p>{"All rights reserved."}</p>
        </footer>
      </div>
    </>
  )
}
