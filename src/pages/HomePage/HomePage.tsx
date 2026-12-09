import { useState } from 'react';
import { Modal } from '../../components/common/Modal/Modal';
import { CaseStudyContent } from '../../components/sections/detail/CaseStudyContent';
import { ProjectContent } from '../../components/sections/detail/ProjectContent';
import { AboutSection } from '../../components/sections/home/AboutSection';
import { Capabilities } from '../../components/sections/home/Capabilities';
import { ContactSection } from '../../components/sections/home/ContactSection';
import { ExperienceSection } from '../../components/sections/home/ExperienceSection';
import { Hero } from '../../components/sections/home/Hero';
import { ProjectsSection } from '../../components/sections/home/ProjectsSection';
import { SkillsSection } from '../../components/sections/home/SkillsSection';
import { featuredCaseStudy } from '../../data/caseStudies';
import { experiences } from '../../data/experience';
import { contentNumbers } from '../../data/numbers';
import { profile } from '../../data/profile';
import { automationProject, projects } from '../../data/projects';
import { skillGroups } from '../../data/skills';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { useLanguage } from '../../hooks/useLanguage';
import { useLocalized } from '../../hooks/useLocalized';

const DETAIL_TITLE_ID = 'detail-title';

/**
 * Beranda: hero, lalu section ber-anchor dengan urutan yang sama seperti navigasi.
 * Halaman ini hanya mengambil data dan meneruskannya ke komponen section lewat props.
 * Studi kasus dan detail proyek dibuka sebagai pop-up di atas beranda.
 */
export function HomePage() {
  const { t } = useLanguage();
  useDocumentMeta(t('meta.home.title'), t('meta.home.description'));

  // Pop-up detail: studi kasus atau salah satu proyek. null = tertutup.
  const [detail, setDetail] = useState<
    { kind: 'caseStudy'; view: 'manual' | 'bugs' } | { kind: 'project'; slug: string } | null
  >(null);
  const openProject =
    detail?.kind === 'project' ? projects.find((p) => p.slug === detail.slug) : undefined;
  const closeDetail = () => setDetail(null);

  // Judul pop-up tampil di header pop-up, bukan di dalam isinya.
  const text = useLocalized(contentNumbers);
  const detailSubject = detail?.kind === 'caseStudy' ? featuredCaseStudy : openProject;

  const featuredBug = featuredCaseStudy.bugReports.find(
    (bug) => bug.id === featuredCaseStudy.featuredBugId,
  );

  return (
    <>
      <Hero profile={profile} numbers={contentNumbers} />
      <AboutSection about={profile.about} numbers={contentNumbers} />
      <Capabilities
        numbers={contentNumbers}
        bug={featuredBug}
        runResults={automationProject.runResults ?? []}
        onOpenCaseStudy={() => setDetail({ kind: 'caseStudy', view: 'manual' })}
        onOpenBugReports={() => setDetail({ kind: 'caseStudy', view: 'bugs' })}
        onOpenAutomation={() => setDetail({ kind: 'project', slug: automationProject.slug })}
      />
      <ProjectsSection
        projects={projects}
        numbers={contentNumbers}
        onOpen={(slug) => setDetail({ kind: 'project', slug })}
      />
      <ExperienceSection items={experiences} numbers={contentNumbers} />
      <SkillsSection groups={skillGroups} />
      <ContactSection profile={profile} />

      <Modal
        open={detail !== null}
        onClose={closeDetail}
        title={
          detailSubject ? (
            <>
              {text(detailSubject.title)},{' '}
              <em className="title-accent">{text(detailSubject.titleAccent)}</em>
            </>
          ) : null
        }
        labelledBy={DETAIL_TITLE_ID}
        closeLabel={t('evidence.close')}
        testId="detail-modal"
      >
        {detail?.kind === 'caseStudy' ? (
          <CaseStudyContent
            caseStudy={featuredCaseStudy}
            numbers={contentNumbers}
            view={detail.view}
          />
        ) : null}
        {openProject ? <ProjectContent project={openProject} numbers={contentNumbers} /> : null}
      </Modal>
    </>
  );
}
