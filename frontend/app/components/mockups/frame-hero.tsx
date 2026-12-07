import Link from "next/link";
import styles from "./frame-hero.module.css";

export default function FrameHero() {
    return (
        <div className={styles.main}>
            <div className={styles.highlightText}>
                <p>Aplikasi manajemen tugas <br  />untuk mahasiswa.</p>
            </div>
            <div className={styles.slogan}>
                <h1>Kuliah Teratur,</h1>
                <h1>tugas nggak numpuk.</h1>
            </div>
            <div className="subtittle">
                <p>Prioritaskan tugas, ringkas materi dengan AI, dan pantau jadwal kuliahmu dalam satu aplikasi.</p>
            </div>
            <div className="button-container">
                <Link href="/get-started" className="get-started-button">Mulai Gratis</Link>
                <Link href="/features" className="learn-more-button">Lihat Fitur</Link>
            </div>
        </div>
    );
}