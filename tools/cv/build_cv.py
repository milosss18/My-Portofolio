"""Membuat CV PDF (ID dan EN) yang isinya selaras dengan portofolio.

Jalankan dari akar repo:  python3 tools/cv/build_cv.py
Butuh Google Chrome/Chromium untuk mencetak HTML ke PDF. Hasil: public/resume/CV-Farhan-Ikmal-{ID,EN}.pdf

Angka (321, 165, 156, 20, 23) dan teks disalin dari src/data; bila data portofolio berubah,
perbarui juga di sini lalu jalankan ulang.
"""

import html
import pathlib
import shutil
import subprocess
import sys
import tempfile

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = ROOT / "public" / "resume"

LINKEDIN = "https://www.linkedin.com/in/farhan-ikmal-664333262"
GITHUB = "https://github.com/milosss18"
INSTAGRAM = "https://www.instagram.com/ikmall1604"
CYPRESS_REPO = "https://github.com/milosss18/cypress-orangehrm-e2e"

CV = {
    "id": {
        "file": "CV-Farhan-Ikmal-ID.pdf",
        "lang": "id",
        "location": "Jakarta Timur, DKI Jakarta",
        "summary": (
            "Junior Quality Assurance Tester, lulusan S1 Teknik Informatika (Oktober 2026). Pada proyek klien, "
            "mengerjakan pengujian manual untuk website company profile dua bahasa beserta CMS-nya: menganalisis "
            "requirements, menyusun skenario uji positif, negatif, dan edge case, menjalankan SIT, serta menulis "
            "bug report lengkap dengan langkah reproduksi dan bukti screenshot. Hasilnya 321 skenario uji "
            "dieksekusi dan 20 butir dicatat di bug list. Saat ini mempelajari dasar automation testing dengan "
            "Cypress dan Playwright. Terbiasa bekerja dalam tim Agile dan berkoordinasi langsung dengan developer. "
            "Tersedia untuk posisi full-time maupun freelance."
        ),
        "h_education": "PENDIDIKAN",
        "education": [
            ("Universitas Indraprasta PGRI", "DKI Jakarta", "S1, Teknik Informatika · IPK 3,18", "September 2022 - Oktober 2026"),
            ("SMKS Angkasa 1 Halim Perdana Kusuma", "DKI Jakarta", "SMK, Teknik Kendaraan Ringan", "Juli 2019 - Mei 2022"),
        ],
        "h_work": "PENGALAMAN KERJA",
        "work": [
            {
                "org": "CV. Inside Job", "place": "DKI Jakarta",
                "role": "Quality Assurance, Freelance", "period": "November 2025 - Juli 2026",
                "summary": "Menguji secara manual dua aplikasi web klien: web pengguna (company profile dan katalog produk dua bahasa) dan CMS-nya.",
                "bullets": [
                    "Menganalisis dokumen requirements dan menyusun test case positif, negatif, dan edge case, misalnya untuk pencarian, filter brand, dan perbandingan produk",
                    "Menguji fungsi empat fitur web pengguna (165 skenario) dan sembilan halaman CMS (156 skenario) sesuai spesifikasi; total 321 skenario",
                    "Menulis bug report dengan judul, langkah reproduksi, prioritas, dan bukti screenshot (20 butir di bug list desktop dan mobile), lalu berkoordinasi dengan developer",
                    "Menguji ulang perbaikan bug dan mencatat screenshot bukti saat status berubah menjadi Passed",
                ],
                "skills": "Manual Testing, Functional Testing, Regression Testing, End-to-End Testing, System Integration Testing (SIT), UAT, Requirements Analysis, Test Case Design, Bug Reporting",
            },
        ],
        "h_intern": "PENGALAMAN MAGANG",
        "intern": [
            {
                "org": "PT. Machro Trend Technology", "place": "DKI Jakarta",
                "role": "Frontend Developer, Magang", "period": "April 2025 - Juli 2025",
                "summary": "Ikut mengembangkan aplikasi IT Helpdesk untuk mengelola tiket keluhan pengguna dengan Java (NetBeans), dikerjakan berkelompok bersama anggota tim magang lain (5 orang).",
                "bullets": [
                    "Membangun dan memperbaiki antarmuka Java Swing pada modul Laporan Peminjaman, Laporan Pegawai, Laporan Tiket, dan Master Pegawai",
                    "Membantu pada bagian database SQL",
                    "Berkolaborasi dengan tim menggunakan GitHub",
                ],
                "skills": "Java, Swing, MySQL, GitHub, Teamwork",
            },
        ],
        "h_project": "PROYEK",
        "projects": [
            {
                "org": "Automation testing dengan Cypress", "place": "",
                "role": "Proyek latihan pribadi, dalam pengembangan", "period": "",
                "summary": "Skrip end-to-end untuk situs demo publik OrangeHRM, dibuat untuk melatih automation testing: 23 test dalam 3 spec (Login, Dashboard, Admin), run terakhir 23 dari 23 lulus.",
                "bullets": [],
                "skills": "Cypress, JavaScript",
                "link": CYPRESS_REPO,
            },
        ],
        "skills_label": "Skills:",
        "repo_label": "Repo:",
        "h_skill": "SKILL",
        "skill_rows": [
            ("Pengujian", "Manual Testing, Functional Testing, Regression Testing, End-to-End Testing, SIT, UAT, Mobile Testing, Bug Reporting"),
            ("Tools", "GitHub, Visual Studio Code, NetBeans, Jira, Microsoft Excel, Microsoft Word"),
            ("Bahasa dan database", "Java, JavaScript, MySQL"),
            ("Dasar, sedang dipelajari", "Cypress, Playwright, Postman, API Testing, TypeScript, CI/CD"),
            ("Soft skill", "Berpikir kritis, Berpikir analitis, Etos kerja, Kerja sama tim"),
        ],
        "h_language": "BAHASA",
        "languages": [("Indonesia", "Menengah atas"), ("Inggris", "Dasar")],
        "h_social": "MEDIA SOSIAL",
    },
    "en": {
        "file": "CV-Farhan-Ikmal-EN.pdf",
        "lang": "en",
        "location": "East Jakarta, DKI Jakarta, Indonesia",
        "summary": (
            "Junior Quality Assurance Tester with a Bachelor's degree in Informatics Engineering (October 2026). "
            "On a client project, carried out manual testing for a bilingual company profile website and its CMS: "
            "analyzing requirements, writing positive, negative, and edge case test scenarios, running SIT, and "
            "writing bug reports complete with reproduction steps and screenshot evidence. The result: 321 test "
            "scenarios executed and 20 items logged in the bug lists. Currently learning the basics of automation "
            "testing with Cypress and Playwright. Used to working in an Agile team and coordinating directly with "
            "developers. Available for full-time and freelance positions."
        ),
        "h_education": "EDUCATION",
        "education": [
            ("Universitas Indraprasta PGRI", "DKI Jakarta", "Bachelor's degree, Informatics Engineering · GPA 3.18", "September 2022 - October 2026"),
            ("SMKS Angkasa 1 Halim Perdana Kusuma", "DKI Jakarta", "Vocational high school, Light Vehicle Engineering", "July 2019 - May 2022"),
        ],
        "h_work": "WORK EXPERIENCE",
        "work": [
            {
                "org": "CV. Inside Job", "place": "DKI Jakarta",
                "role": "Quality Assurance, Freelance", "period": "November 2025 - July 2026",
                "summary": "Manually tested two client web applications: the user web (a bilingual company profile and product catalog) and its CMS.",
                "bullets": [
                    "Analyzed requirements documents and wrote positive, negative, and edge case test cases, for example for search, brand filter, and product comparison",
                    "Tested the functions of four user web features (165 scenarios) and nine CMS pages (156 scenarios) against the specifications; 321 scenarios in total",
                    "Wrote bug reports with a title, reproduction steps, priority, and screenshot evidence (20 items in the desktop and mobile bug lists), then coordinated with developers",
                    "Retested bug fixes and recorded screenshot evidence when the status changed to Passed",
                ],
                "skills": "Manual Testing, Functional Testing, Regression Testing, End-to-End Testing, System Integration Testing (SIT), UAT, Requirements Analysis, Test Case Design, Bug Reporting",
            },
        ],
        "h_intern": "INTERNSHIP EXPERIENCE",
        "intern": [
            {
                "org": "PT. Machro Trend Technology", "place": "DKI Jakarta",
                "role": "Frontend Developer, Intern", "period": "April 2025 - July 2025",
                "summary": "Helped develop an IT Helpdesk application to manage user complaint tickets with Java (NetBeans), built in a group with other interns (5 people).",
                "bullets": [
                    "Built and improved the Java Swing interface for the Loan Report, Employee Report, Ticket Report, and Employee Master modules",
                    "Helped with the SQL database part",
                    "Collaborated with the team using GitHub",
                ],
                "skills": "Java, Swing, MySQL, GitHub, Teamwork",
            },
        ],
        "h_project": "PROJECT",
        "projects": [
            {
                "org": "Automation testing with Cypress", "place": "",
                "role": "Personal practice project, in progress", "period": "",
                "summary": "End-to-end scripts for the public OrangeHRM demo site, written to practise automation testing: 23 tests across 3 specs (Login, Dashboard, Admin), latest run 23 of 23 passed.",
                "bullets": [],
                "skills": "Cypress, JavaScript",
                "link": CYPRESS_REPO,
            },
        ],
        "skills_label": "Skills:",
        "repo_label": "Repo:",
        "h_skill": "SKILLS",
        "skill_rows": [
            ("Testing", "Manual Testing, Functional Testing, Regression Testing, End-to-End Testing, SIT, UAT, Mobile Testing, Bug Reporting"),
            ("Tools", "GitHub, Visual Studio Code, NetBeans, Jira, Microsoft Excel, Microsoft Word"),
            ("Languages and databases", "Java, JavaScript, MySQL"),
            ("Basics, currently learning", "Cypress, Playwright, Postman, API Testing, TypeScript, CI/CD"),
            ("Soft skills", "Critical thinking, Analytical thinking, Work ethic, Teamwork"),
        ],
        "h_language": "LANGUAGES",
        "languages": [("Indonesian", "Upper intermediate"), ("English", "Elementary")],
        "h_social": "SOCIAL MEDIA",
    },
}

CSS = """
@page { size: A4; margin: 9mm 13mm; }
* { box-sizing: border-box; }
body { margin: 0; color: #000; font: 9pt/1.29 Arial, "Liberation Sans", Helvetica, sans-serif; }
a { color: #0b57d0; }
h1 { margin: 0 0 4pt; font-size: 20pt; letter-spacing: 1.5pt; text-align: center; }
.contact, .address { margin: 0; text-align: center; }
.contact span { margin: 0 5pt; }
.summary { margin: 7pt 0 0; text-align: justify; }
h2 { margin: 7pt 0 3pt; padding-bottom: 1pt; border-bottom: 1.6pt solid #000; font-size: 10pt; break-after: avoid; }
.entry { margin-bottom: 4pt; break-inside: avoid; }
.row { display: flex; justify-content: space-between; gap: 12pt; }
.row b { font-weight: 700; }
.row i { font-style: italic; }
.entry p { margin: 0; text-align: justify; }
ul { margin: 2pt 0 2pt; padding-left: 11pt; }
li { margin: 0; }
.skills { margin-top: 2pt !important; }
table { width: 100%; border-collapse: collapse; }
td { padding: 1.2pt 0; vertical-align: top; }
td:first-child { width: 31%; }
.two { display: flex; }
.two > div { flex: 1; }
.two b, .social b { display: block; }
.social { display: flex; gap: 40pt; }
.bottom { display: flex; gap: 24pt; }
.bottom > section { flex: 1; }
"""


def esc(text: str) -> str:
    return html.escape(text, quote=False)


def entry(item: dict, cv: dict) -> str:
    parts = ['<div class="entry">']
    parts.append(f'<div class="row"><b>{esc(item["org"])}</b><b>{esc(item["place"])}</b></div>')
    parts.append(f'<div class="row"><i>{esc(item["role"])}</i><span>{esc(item["period"])}</span></div>')
    parts.append(f'<p>{esc(item["summary"])}</p>')
    if item["bullets"]:
        parts.append("<ul>" + "".join(f"<li>{esc(b)}</li>" for b in item["bullets"]) + "</ul>")
    parts.append(f'<p class="skills"><b>{cv["skills_label"]}</b> {esc(item["skills"])}</p>')
    if item.get("link"):
        link = item["link"]
        parts.append(f'<p><b>{cv["repo_label"]}</b> <a href="{link}">{esc(link.removeprefix("https://"))}</a></p>')
    parts.append("</div>")
    return "".join(parts)


def render(cv: dict) -> str:
    education = "".join(
        f'<div class="entry"><div class="row"><b>{esc(school)}</b><b>{esc(place)}</b></div>'
        f'<div class="row"><i>{esc(degree)}</i><span>{esc(period)}</span></div></div>'
        for school, place, degree, period in cv["education"]
    )
    skills = "".join(f"<tr><td>{esc(label)}</td><td>{esc(value)}</td></tr>" for label, value in cv["skill_rows"])
    languages = "".join(f"<div><b>{esc(name)}</b><i>{esc(level)}</i></div>" for name, level in cv["languages"])
    return f"""<!doctype html>
<html lang="{cv['lang']}"><head><meta charset="utf-8"><title>CV Farhan Ikmal</title><style>{CSS}</style></head><body>
<h1>FARHAN IKMAL</h1>
<p class="contact"><a href="tel:+6285772167192">085772167192</a><span>|</span><a href="mailto:farhan16.yr@gmail.com">farhan16.yr@gmail.com</a><span>|</span><a href="{LINKEDIN}">{LINKEDIN.removeprefix('https://www.')}</a></p>
<p class="address">{esc(cv['location'])}</p>
<p class="summary">{esc(cv['summary'])}</p>
<h2>{cv['h_work']}</h2>{''.join(entry(item, cv) for item in cv['work'])}
<h2>{cv['h_intern']}</h2>{''.join(entry(item, cv) for item in cv['intern'])}
<h2>{cv['h_project']}</h2>{''.join(entry(item, cv) for item in cv['projects'])}
<h2>{cv['h_education']}</h2>{education}
<h2>{cv['h_skill']}</h2><table>{skills}</table>
<div class="bottom">
<section><h2>{cv['h_language']}</h2><div class="two">{languages}</div></section>
<section><h2>{cv['h_social']}</h2>
<div class="social"><div><b>GitHub</b><a href="{GITHUB}">milosss18</a></div><div><b>Instagram</b><a href="{INSTAGRAM}">ikmall1604</a></div></div></section>
</div>
</body></html>"""


def main() -> int:
    chrome = next((p for p in map(shutil.which, ("google-chrome", "chromium", "chromium-browser")) if p), None)
    if chrome is None:
        print("Google Chrome/Chromium tidak ditemukan.", file=sys.stderr)
        return 1
    OUT.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        for cv in CV.values():
            source = pathlib.Path(tmp) / f"{cv['lang']}.html"
            source.write_text(render(cv), encoding="utf-8")
            target = OUT / cv["file"]
            subprocess.run(
                [chrome, "--headless=new", "--disable-gpu", "--no-pdf-header-footer",
                 f"--print-to-pdf={target}", source.as_uri()],
                check=True, capture_output=True,
            )
            print("OK", target.relative_to(ROOT))
    return 0


if __name__ == "__main__":
    sys.exit(main())
