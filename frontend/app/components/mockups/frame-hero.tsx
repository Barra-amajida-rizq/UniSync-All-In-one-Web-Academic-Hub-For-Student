import Link from "next/link";
import styles from "./frame-hero.module.css";

export default function FrameHero() {
    return (
        <div className={styles.main}>
            <div className={styles.highlightText}>
                <p>Aplikasi manajemen tugas untuk mahasiswa.</p>
            </div>
            <div className={styles.slogan}>
                <h1>Kuliah Teratur,</h1>
                <h1 className={styles.purpleText}>tugas nggak <br/> numpuk.</h1>
            </div>
            <div className={styles.subtittle}>
                <p>Prioritaskan tugas, ringkas materi dengan AI, dan pantau jadwal <br/> kuliahmu dalam satu aplikasi.</p>
            </div>
            <div className={styles.buttonContainer}>
                <Link href="/get-started" className={styles.getStartedButton}>Mulai Gratis</Link>
                <Link href="/features" className={styles.lihatFitur}>Lihat Fitur</Link>
            </div>
        </div>
    );
}