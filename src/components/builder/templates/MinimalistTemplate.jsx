import { useResume } from "../../../contexts/ResumeContext";

export default function MinimalistTemplate() {
  const { resumeData } = useResume();
  const { personalInfo, workExperience, education, skills, projects } = resumeData;

  const renderBullets = (text) => {
    if (!text) return null;
    const bullets = text.split('\n').filter(b => b.trim().length > 0);
    return (
      <ul className="mt-2 space-y-1 text-[#64748b] text-sm font-light">
        {bullets.map((bullet, i) => (
          <li key={i} className="flex gap-2">
            <span className="text-[#cbd5e1]">-</span>
            <span>{bullet.replace(/^-/, '').trim()}</span>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <div className="bg-[#ffffff] w-full h-full min-h-[29.7cm] p-16 text-[#1e293b] font-sans mx-auto flex flex-col">
      {/* Minimal Header */}
      <header className="mb-12">
        <h1 className="text-4xl font-light tracking-wide text-[#0f172a] mb-2">
          {personalInfo.firstName} <span className="font-semibold">{personalInfo.lastName}</span>
        </h1>
        <div className="flex flex-wrap gap-4 text-xs tracking-widest uppercase text-[#94a3b8] font-medium">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.address && <span>{personalInfo.address}</span>}
          {personalInfo.linkedin && <span>{personalInfo.linkedin}</span>}
        </div>
      </header>

      <div className="flex-1 space-y-12">
        
        {/* Summary */}
        {personalInfo.summary && (
          <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[#94a3b8] pt-1">Profile</h2>
            <div className="md:col-span-3">
              <p className="text-[#475569] text-sm leading-relaxed font-light">{personalInfo.summary}</p>
            </div>
          </section>
        )}

        {/* Experience */}
        {workExperience?.length > 0 && (
          <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[#94a3b8] pt-1">Experience</h2>
            <div className="md:col-span-3 space-y-8">
              {workExperience.map(exp => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="font-semibold text-[#0f172a]">{exp.position}</h3>
                    <span className="text-xs text-[#94a3b8] tracking-wider">
                      {exp.startDate} — {exp.endDate || 'Present'}
                    </span>
                  </div>
                  <div className="text-sm text-[#64748b] mb-3">{exp.company} {exp.location && `• ${exp.location}`}</div>
                  {renderBullets(exp.description)}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {education?.length > 0 && (
          <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[#94a3b8] pt-1">Education</h2>
            <div className="md:col-span-3 space-y-6">
              {education.map(edu => (
                <div key={edu.id}>
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-semibold text-[#0f172a]">{edu.degree} — {edu.fieldOfStudy}</h3>
                    <span className="text-xs text-[#94a3b8] tracking-wider">{edu.startDate} — {edu.endDate}</span>
                  </div>
                  <div className="text-sm text-[#64748b] mt-1">{edu.institution}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects?.length > 0 && (
          <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[#94a3b8] pt-1">Projects</h2>
            <div className="md:col-span-3 space-y-6">
              {projects.map(proj => (
                <div key={proj.id}>
                  <div className="flex items-baseline gap-3 mb-1">
                    <h3 className="font-semibold text-[#0f172a]">{proj.name}</h3>
                    {proj.link && <span className="text-xs text-[#94a3b8]">{proj.link}</span>}
                  </div>
                  <p className="text-sm text-[#64748b] font-light leading-relaxed">{proj.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {skills?.length > 0 && (
          <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[#94a3b8] pt-1">Skills</h2>
            <div className="md:col-span-3">
              <div className="flex flex-wrap gap-2">
                {skills.map(skill => (
                  <span key={skill.id} className="text-sm text-[#475569] font-light border border-[#e2e8f0] px-3 py-1 rounded-full">
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          </section>
        )}

      </div>
    </div>
  );
}
