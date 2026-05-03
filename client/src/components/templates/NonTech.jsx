import { Mail, Phone, MapPin, Linkedin, Globe } from "lucide-react";

const NonTechTemplate = ({ data, accentColor = "#7C3AED" }) => {

    const formatDate = (dateStr) => {
        if (!dateStr) return "";
        const [year, month] = dateStr.split("-");
        return new Date(year, month - 1).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short"
        });
    };

    return (
        <div className="max-w-4xl mx-auto bg-white shadow-md p-8 text-gray-800">

            {/* HEADER */}
            <header className="mb-6 border-b pb-4">
                <h1 className="text-3xl font-bold">
                    {data.personal_info?.full_name}
                </h1>

                <p className="text-gray-600 text-sm mt-1">
                    {data.personal_info?.email} | {data.personal_info?.phone}
                </p>

                <div className="flex flex-wrap gap-3 mt-2 text-sm text-gray-600">
                    {data.personal_info?.location && <span><MapPin className="inline size-4" /> {data.personal_info.location}</span>}
                    {data.personal_info?.linkedin && <span><Linkedin className="inline size-4" /> {data.personal_info.linkedin}</span>}
                    {data.personal_info?.website && <span><Globe className="inline size-4" /> {data.personal_info.website}</span>}
                </div>
            </header>

            {/* SUMMARY */}
            {data.professional_summary && (
                <section className="mb-5">
                    <h2 className="text-lg font-semibold mb-2" style={{ color: accentColor }}>
                        PROFESSIONAL SUMMARY
                    </h2>
                    <p className="text-gray-700 leading-relaxed">
                        {data.professional_summary}
                    </p>
                </section>
            )}

            {/* EXPERIENCE */}
            {data.experience?.length > 0 && (
                <section className="mb-5">
                    <h2 className="text-lg font-semibold mb-3" style={{ color: accentColor }}>
                        EXPERIENCE
                    </h2>

                    {data.experience.map((exp, i) => (
                        <div key={i} className="mb-4">
                            <div className="flex justify-between">
                                <div>
                                    <h3 className="font-semibold">{exp.position}</h3>
                                    <p className="text-gray-600">{exp.company}</p>
                                </div>

                                <p className="text-sm text-gray-500">
                                    {formatDate(exp.start_date)} - {exp.is_current ? "Present" : formatDate(exp.end_date)}
                                </p>
                            </div>

                            <p className="text-gray-700 text-sm mt-1 whitespace-pre-line">
                                {exp.description}
                            </p>
                        </div>
                    ))}
                </section>
            )}

            {/* EDUCATION */}
            {data.education?.length > 0 && (
                <section className="mb-5">
                    <h2 className="text-lg font-semibold mb-3" style={{ color: accentColor }}>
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

            {/* ACHIEVEMENTS (mapped from project) */}
            {data.project?.length > 0 && (
                <section className="mb-5">
                    <h2 className="text-lg font-semibold mb-3" style={{ color: accentColor }}>
                        ACHIEVEMENTS
                    </h2>

                    <ul className="list-disc ml-5 space-y-2 text-gray-700">
                        {data.project.map((item, i) => (
                            <li key={i}>
                                <span className="font-medium">{item.name}:</span> {item.description}
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            {/* SKILLS */}
            {data.skills?.length > 0 && (
                <section>
                    <h2 className="text-lg font-semibold mb-3" style={{ color: accentColor }}>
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

export default NonTechTemplate;