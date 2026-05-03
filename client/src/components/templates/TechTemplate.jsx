import { Mail, Phone, MapPin, Linkedin, Globe } from "lucide-react";

const TechTemplate = ({ data, accentColor = "#2563EB" }) => {

    const formatDate = (dateStr) => {
        if (!dateStr) return "";
        const [year, month] = dateStr.split("-");
        return new Date(year, month - 1).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short"
        });
    };

    return (
        <div className="max-w-5xl mx-auto bg-white shadow-lg p-8 text-gray-800">

            {/* HEADER */}
            <header className="border-b pb-6 mb-6">
                <h1 className="text-3xl font-bold" style={{ color: accentColor }}>
                    {data.personal_info?.full_name}
                </h1>

                <p className="text-lg text-gray-600">
                    {data.personal_info?.profession}
                </p>

                <div className="flex flex-wrap gap-4 mt-3 text-sm text-gray-600">
                    {data.personal_info?.email && (
                        <span><Mail className="inline size-4" /> {data.personal_info.email}</span>
                    )}
                    {data.personal_info?.phone && (
                        <span><Phone className="inline size-4" /> {data.personal_info.phone}</span>
                    )}
                    {data.personal_info?.location && (
                        <span><MapPin className="inline size-4" /> {data.personal_info.location}</span>
                    )}
                    {data.personal_info?.linkedin && (
                        <span><Linkedin className="inline size-4" /> {data.personal_info.linkedin}</span>
                    )}
                    {data.personal_info?.website && (
                        <span><Globe className="inline size-4" /> {data.personal_info.website}</span>
                    )}
                </div>
            </header>

            {/* SUMMARY */}
            {data.professional_summary && (
                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-2" style={{ color: accentColor }}>
                        PROFESSIONAL SUMMARY
                    </h2>
                    <p className="text-gray-700 leading-relaxed">
                        {data.professional_summary}
                    </p>
                </section>
            )}

            {/* PROJECTS */}
            {data.project?.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-3" style={{ color: accentColor }}>
                        PROJECTS
                    </h2>

                    <div className="space-y-4">
                        {data.project.map((proj, i) => (
                            <div key={i} className="border-l-4 pl-4" style={{ borderColor: accentColor }}>
                                <h3 className="font-semibold text-gray-900">
                                    {proj.name}
                                </h3>
                                <p className="text-sm text-gray-600">
                                    {proj.tech_stack}
                                </p>
                                <p className="text-gray-700 text-sm mt-1">
                                    {proj.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* EXPERIENCE */}
            {data.experience?.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-3" style={{ color: accentColor }}>
                        PROFESSIONAL EXPERIENCE
                    </h2>

                    <div className="space-y-4">
                        {data.experience.map((exp, i) => (
                            <div key={i} className="border-l-4 pl-4" style={{ borderColor: accentColor }}>
                                <div className="flex justify-between">
                                    <div>
                                        <h3 className="font-semibold">{exp.position}</h3>
                                        <p className="text-gray-600">{exp.company}</p>
                                    </div>

                                    <p className="text-sm text-gray-500">
                                        {formatDate(exp.start_date)} - {exp.is_current ? "Present" : formatDate(exp.end_date)}
                                    </p>
                                </div>

                                <p className="text-gray-700 text-sm mt-1">
                                    {exp.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* EDUCATION */}
            {data.education?.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-3" style={{ color: accentColor }}>
                        EDUCATION
                    </h2>

                    {data.education.map((edu, i) => (
                        <div key={i} className="flex justify-between mb-2">
                            <div>
                                <h3 className="font-semibold">
                                    {edu.degree} {edu.field && `in ${edu.field}`}
                                </h3>
                                <p className="text-gray-600">{edu.institution}</p>
                            </div>

                            <p className="text-sm text-gray-500">
                                {formatDate(edu.graduation_date)}
                            </p>
                        </div>
                    ))}
                </section>
            )}

            {/* SKILLS */}
            {data.skills?.length > 0 && (
                <section>
                    <h2 className="text-xl font-semibold mb-3" style={{ color: accentColor }}>
                        SKILLS
                    </h2>

                    <div className="flex flex-wrap gap-2">
                        {data.skills.map((skill, i) => (
                            <span
                                key={i}
                                className="bg-gray-200 px-3 py-1 rounded text-sm"
                            >
                                {skill}
                            </span>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
};

export default TechTemplate;