import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router';
import { ArrowUpRight, BriefcaseBusiness } from 'lucide-react';
import { ApplianceArt, artForSlug } from '@/components/ApplianceArt';
import { Reveal } from '@/components/Reveal';
import { LinkButton } from '@/components/ui/Button';
import { EmptyBlock } from '@/components/ui/States';
import { usePageMeta } from '@/hooks/usePageMeta';

type Project = {
  id: string; title: string; slug: string; category: string; summary: string;
  description?: string; date?: string | null; location?: string; images?: string[];
  featured?: boolean; status?: 'published' | 'draft';
};

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  usePageMeta({ title: 'Projects and completed work', description: 'Browse selected appliance installations, spare-parts supply and completed customer work.' });

  useEffect(() => {
    let active = true;
    fetch('/data/projects.json')
      .then((response) => { if (!response.ok) throw new Error('Unable to load projects'); return response.json() as Promise<Project[]>; })
      .then((items) => { if (active) setProjects(items.filter((item) => item.status !== 'draft')); })
      .catch(() => { if (active) setProjects([]); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const categories = useMemo(() => ['All', ...Array.from(new Set(projects.map((project) => project.category).filter(Boolean)))], [projects]);
  const visibleProjects = useMemo(() => activeCategory === 'All' ? projects : projects.filter((project) => project.category === activeCategory), [activeCategory, projects]);

  return (
    <>
      <section className="blueprint text-white">
        <div className="shell py-10 md:py-14">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-orange-300">Our work</p>
          <h1 className="text-5xl md:text-6xl">Projects & completed work</h1>
          <p className="mt-3 max-w-[58ch] text-lg text-navy-100">A look at appliance-related work, installations and spare-parts support. Check back as we add more projects.</p>
        </div>
      </section>
      <section className="shell py-8 md:py-12" aria-label="Project gallery">
        {categories.length > 1 && (
          <div className="mb-8 flex flex-wrap gap-2" aria-label="Filter projects by category">
            {categories.map((category) => (
              <button key={category} type="button" onClick={() => setActiveCategory(category)} aria-pressed={activeCategory === category}
                className={`min-h-10 rounded-full border px-4 text-sm font-semibold transition-colors ${activeCategory === category ? 'border-navy-950 bg-navy-950 text-white' : 'border-line bg-white text-navy-900 hover:border-orange-500'}`}>
                {category}
              </button>
            ))}
          </div>
        )}
        {loading ? <div className="py-16 text-center text-muted" role="status">Loading projects…</div> : !visibleProjects.length ? (
          <EmptyBlock icon={BriefcaseBusiness} title="Projects will be showcased here soon">
            <p className="mb-4">Contact us to ask about our products and availability.</p>
            <LinkButton to="/contact">Contact us</LinkButton>
          </EmptyBlock>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project) => (
              <Reveal key={project.id}>
                <article className="group h-full overflow-hidden rounded-xl border border-line bg-white shadow-sm transition-shadow hover:shadow-md">
                  <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-slate-50 text-navy-800">
                    {project.images?.[0] ? <img src={project.images[0]} alt={project.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /> : <ApplianceArt kind={artForSlug(project.category)} className="size-36 text-navy-700" />}
                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-navy-900">{project.category}</span>
                  </div>
                  <div className="p-5">
                    <h2 className="font-display text-2xl font-bold text-navy-950">{project.title}</h2>
                    <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted">{project.summary}</p>
                    {(project.location || project.date) && <p className="mt-3 text-xs text-muted">{[project.location, project.date].filter(Boolean).join(' · ')}</p>}
                    <Link to="/contact" className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-navy-900 hover:text-orange-600">Enquire about similar work <ArrowUpRight className="size-4" aria-hidden /></Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </section>
      <section className="bg-slate-50">
        <div className="shell flex flex-col gap-4 py-10 md:flex-row md:items-center md:justify-between md:py-12">
          <div><h2 className="font-display text-3xl font-bold text-navy-950">Looking for a particular part or appliance?</h2><p className="mt-2 text-muted">Tell us what you need and we'll help you enquire about availability.</p></div>
          <LinkButton to="/enquiry" className="shrink-0">Send an enquiry</LinkButton>
        </div>
      </section>
    </>
  );
}
