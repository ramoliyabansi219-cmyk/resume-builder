import { useResume } from "../../../contexts/ResumeContext";

export default function ClassicTemplate() {
  const { resumeData } = useResume();
  const { personalInfo, workExperience, education, skills, projects } = resumeData;

  const renderBullets = (text) => {
    if (!text) return null;
    const bullets = text.split('\n').filter(b => b.trim().length > 0);
    return (
      <ul className="list-disc pl-5 mt-1 space-y-0.5 text-[#000000] text-sm font-serif">
        {bullets.map((bullet, i) => (
          <li key={i}>{bullet.replace(/^-/, '').trim()}</li>
        ))}
      </ul>
    );
  };

  return (
    <div className="bg-[#ffffff] w-full h-full min-h-[29.7cm] p-12 text-[#000000] font-serif mx-auto flex flex-col">
      {/* Header */}
      <header className="text-center border-b-[3px] border-[#000000] pb-4 mb-6">
        <h1 className="text-3xl font-bold uppercase tracking-widest text-[#000000]">
          {personalInfo.firstName} {personalInfo.lastName}
        </h1>
        <div className="flex flex-wrap justify-center gap-x-3 mt-2 text-sm text-[#000000]">
          {personalInfo.address && <span>{personalInfo.address}</span>}
          {personalInfo.phone && (
            <>
              <span className="font-bold">•</span>
              <span>{personalInfo.phone}</span>
            </>
          )}
          {personalInfo.email && (
            <>
              <span className="font-bold">•</span>
              <span>{personalInfo.email}</span>
            </>
          )}
          {personalInfo.linkedin && (
            <>
              <span className="font-bold">•</span>
              <span>{personalInfo.linkedin}</span>
            </>
          )}
        </div>
      </header>

      {/* Summary */}
      {personalInfo.summary && (
        <section className="mb-6">
          <h2 className="text-lg font-bold uppercase border-b border-[#000000] pb-1 mb-2">Summary</h2>
          <p className="text-sm leading-relaxed text-justify">{personalInfo.summary}</p>
        </section>
      )}

      {/* Experience */}
      {workExperience?.length > 0 && (
        <section className="mb-6">
          <h2 className="text-lg font-bold uppercase border-b border-[#000000] pb-1 mb-3">Professional Experience</h2>
          <div className="space-y-4">
            {workExperience.map(exp => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline">
                  <h3 className="font-bold text-base">{exp.position}</h3>
                  <span className="text-sm font-semibold italic">
                    {exp.startDate} - {exp.endDate || 'Present'}
                  </span>
                </div>
                <div className="text-sm italic mb-1">{exp.company} {exp.location && `— ${exp.location}`}</div>
                {renderBullets(exp.description)}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects?.length > 0 && (
        <section className="mb-6">
          <h2 className="text-lg font-bold uppercase border-b border-[#000000] pb-1 mb-3">Selected Projects</h2>
          <div className="space-y-3">
            {projects.map(proj => (
              <div key={proj.id}>
                <div className="flex justify-between items-baseline">
                  <h3 className="font-bold text-base">{proj.name}</h3>
                  {proj.link && <span className="text-sm italic">{proj.link}</span>}
                </div>
                <p className="text-sm text-[#000000] mt-0.5">{proj.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills & Education side by side for classic look */}
      <div className="flex gap-8">
        <div className="w-1/2">
          {skills?.length > 0 && (
            <section className="mb-6">
              <h2 className="text-lg font-bold uppercase border-b border-[#000000] pb-1 mb-3">Core Competencies</h2>
              <ul className="list-disc pl-5 text-sm columns-2 gap-4">
                {skills.map(skill => (
                  <li key={skill.id} className="mb-0.5">{skill.name}</li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <div className="w-1/2">
          {education?.length > 0 && (
            <section className="mb-6">
              <h2 className="text-lg font-bold uppercase border-b border-[#000000] pb-1 mb-3">Education</h2>
              <div className="space-y-3">
                {education.map(edu => (
                  <div key={edu.id}>
                    <h3 className="font-bold text-sm">{edu.degree} in {edu.fieldOfStudy}</h3>
                    <div className="text-sm italic">{edu.institution}</div>
                    <div className="text-sm">{edu.startDate} - {edu.endDate}</div>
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
