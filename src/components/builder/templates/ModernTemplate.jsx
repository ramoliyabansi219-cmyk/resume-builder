import { useResume } from "../../../contexts/ResumeContext";

export default function ModernTemplate() {
  const { resumeData } = useResume();
  const { personalInfo, workExperience, education, skills, projects } = resumeData;

  // Render bullets safely handling empty strings or poorly formatted ones
  const renderBullets = (text) => {
    if (!text) return null;
    const bullets = text.split('\n').filter(b => b.trim().length > 0);
    return (
      <ul className="list-disc pl-5 mt-2 space-y-1 text-[#334155] text-sm">
        {bullets.map((bullet, i) => (
          <li key={i}>{bullet.replace(/^-/, '').trim()}</li>
        ))}
      </ul>
    );
  };

  return (
    <div className="bg-[#ffffff] w-full h-full min-h-[29.7cm] p-10 text-[#0f172a] font-sans mx-auto flex flex-col">
      {/* Header */}
      <header className="border-b-2 border-[#0f172a] pb-6 mb-6">
        <h1 className="text-4xl font-black uppercase tracking-tight text-[#0f172a]">
          {personalInfo.firstName} <span className="text-[#2563eb]">{personalInfo.lastName}</span>
        </h1>
        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-sm font-medium text-[#475569]">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && (
            <>
              <span className="text-[#cbd5e1]">•</span>
              <span>{personalInfo.phone}</span>
            </>
          )}
          {personalInfo.address && (
            <>
              <span className="text-[#cbd5e1]">•</span>
              <span>{personalInfo.address}</span>
            </>
          )}
          {personalInfo.linkedin && (
            <>
              <span className="text-[#cbd5e1]">•</span>
              <span className="text-[#2563eb]">{personalInfo.linkedin}</span>
            </>
          )}
        </div>
      </header>

      <div className="flex flex-col md:flex-row gap-8 flex-1">
        {/* Left Column (Main Content) */}
        <div className="w-full md:w-2/3 space-y-8">
          
          {/* Summary */}
          {personalInfo.summary && (
            <section>
              <h2 className="text-xl font-bold uppercase tracking-wider text-[#0f172a] border-b border-[#e2e8f0] pb-2 mb-3">Professional Summary</h2>
              <p className="text-[#334155] text-sm leading-relaxed">{personalInfo.summary}</p>
            </section>
          )}

          {/* Experience */}
          {workExperience?.length > 0 && (
            <section>
              <h2 className="text-xl font-bold uppercase tracking-wider text-[#0f172a] border-b border-[#e2e8f0] pb-2 mb-4">Experience</h2>
              <div className="space-y-6">
                {workExperience.map(exp => (
                  <div key={exp.id}>
                    <div className="flex justify-between items-baseline mb-1">
                      <h3 className="font-bold text-[#0f172a]">{exp.position}</h3>
                      <span className="text-xs font-semibold text-[#2563eb] bg-[#eff6ff] px-2 py-0.5 rounded">
                        {exp.startDate} - {exp.endDate || 'Present'}
                      </span>
                    </div>
                    <div className="text-sm font-medium text-[#475569] mb-2">{exp.company} {exp.location && `| ${exp.location}`}</div>
                    {renderBullets(exp.description)}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projects */}
          {projects?.length > 0 && (
            <section>
              <h2 className="text-xl font-bold uppercase tracking-wider text-[#0f172a] border-b border-[#e2e8f0] pb-2 mb-4">Projects</h2>
              <div className="space-y-4">
                {projects.map(proj => (
                  <div key={proj.id}>
                    <div className="flex justify-between items-baseline mb-1">
                      <h3 className="font-bold text-[#0f172a]">{proj.name}</h3>
                      {proj.link && <span className="text-xs text-[#2563eb]">{proj.link}</span>}
                    </div>
                    <p className="text-sm text-[#334155] mt-1">{proj.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

        </div>

        {/* Right Column (Sidebar) */}
        <div className="w-full md:w-1/3 space-y-8">
          
          {/* Skills */}
          {skills?.length > 0 && (
            <section>
              <h2 className="text-xl font-bold uppercase tracking-wider text-[#0f172a] border-b border-[#e2e8f0] pb-2 mb-4">Skills</h2>
              <div className="flex flex-wrap gap-2">
                {skills.map(skill => (
                  <span key={skill.id} className="bg-[#f1f5f9] text-[#1e293b] text-xs font-semibold px-2.5 py-1 rounded-md">
                    {skill.name}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Education */}
          {education?.length > 0 && (
            <section>
              <h2 className="text-xl font-bold uppercase tracking-wider text-[#0f172a] border-b border-[#e2e8f0] pb-2 mb-4">Education</h2>
              <div className="space-y-4">
                {education.map(edu => (
                  <div key={edu.id}>
                    <h3 className="font-bold text-[#0f172a] text-sm">{edu.degree} in {edu.fieldOfStudy}</h3>
                    <div className="text-sm text-[#475569] mt-0.5">{edu.institution}</div>
                    <div className="text-xs text-[#64748b] mt-1">{edu.startDate} - {edu.endDate}</div>
                  </div>
                ))}
              </div>
            </section>
          )}
          
        </div>
      </div>
    </div>
  );
}
