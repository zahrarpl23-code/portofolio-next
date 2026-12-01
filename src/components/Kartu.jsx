import SkillCard from "./SkillCard.jsx";

const skills = [
    { nama: "HTML", level: "Menengah" },
    { nama: "CSS", level: "Menengah" },
    { nama: "Git dan GitHub", level: "Dasar" },
    { nama: "Desain poster dengan Canva", level: "Mahir" },
    { nama: "JavaScript", level: "Dasar" },
];

export default function Kartu() {
    return (
        <>
            <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <h2 className="mb-3 text-2xl font-bold text-utama">Tentang Saya</h2>
                <p>
                    Saya tinggal di Blitar dan senang mencoba hal baru di dunia
                    teknologi. Saya ingin bisa membuat website yang bermanfaat untuk
                    sekolah dan UMKM di sekitar rumah.
                </p>
            </section>

            <div className="grid gap-4 md:grid-cols-2">
                <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                    <h2 className="mb-3 text-2xl font-bold text-utama">Hobi</h2>
                    <ul className="list-disc pl-5">
                        <li>Bermain bola voli</li>
                        <li>Melihat drama cina</li>
                        <li>Mendengarkan musik</li>
                    </ul>
                </section>

                <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                    <h2 className="mb-3 text-2xl font-bold text-utama">Cita-cita</h2>
                    <p>
                        Menjadi <strong>Full Stack Web Developer</strong>. Langkah yang
                        saya rencanakan:
                    </p>
                    <ul className="list-disc pl-5">
                        <li>Menuntaskan Kelas Industri UBIG sampai Semester 4</li>
                        <li>Magang di perusahaan teknologi</li>
                        <li>Bekerja sebagai Web Developer</li>
                    </ul>
                </section>

            </div>

            <section>
                <h2 className="mb-4 text-2xl font-bold text-utama">Keahlian</h2>
                <div className="grid gap-4 md:grid-cols-3">
                    {skills.map((skill) => (
                        <SkillCard
                            key={skill.nama}
                            nama={skill.nama}
                            level={skill.level}
                        />
                    ))}
                </div>
            </section>

            <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <h2 className="mb-3 text-2xl font-bold text-utama">Jadwal Belajar</h2>
                <table className="w-full border-collapse border border-gray-300">
                    <thead className="bg-utama text-white">
                        <tr>
                            <th className="border border-gray-300 p-2">Hari</th>
                            <th className="border border-gray-300 p-2">Waktu</th>
                            <th className="border border-gray-300 p-2">Kegiatan</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td className="border border-gray-300 p-2">Senin</td>
                            <td className="border border-gray-300 p-2">19.00 - 20.00</td>
                            <td className="border border-gray-300 p-2">Membaca ulang modul dan membuat rangkuman</td>
                        </tr>
                        <tr>
                            <td className="border border-gray-300 p-2">Rabu</td>
                            <td className="border border-gray-300 p-2">17.30 - 20.00</td>
                            <td className="border border-gray-300 p-2">Mengerjakan tugas praktik</td>
                        </tr>
                        <tr>
                            <td className="border border-gray-300 p-2">Sabtu</td>
                            <td className="border border-gray-300 p-2">19.20 - 21.00</td>
                            <td className="border border-gray-300 p-2">Merekam video dan mengevaluasi hasil belajar</td>
                        </tr>
                    </tbody>
                </table>
            </section>
        </>
    );
}