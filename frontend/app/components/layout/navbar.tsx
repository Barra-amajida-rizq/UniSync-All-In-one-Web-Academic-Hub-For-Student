import Image from "next/image";
import Link from "next/link";
import styles from "./navbar.module.css";

export default function Navbar() {
    return (
        <>
            <header className={styles.header}>
                <Image src="/logo.svg" alt="UniSync" width={56} height={56}/>
                <span className={styles.appName}>UniSync</span>
            

                <nav className={styles.nav}>
                    <Link href="/about">About</Link>
                    <Link href="/features">Features</Link>
                    <Link href="/contact">Contact</Link>
                </nav>

                <div className={styles.auth}>
                    <Link href="/login">Login</Link>
                    <Link href="/signup" className={styles.regist}>Join</Link>
                </div>
            </header>
        </>
    );
}