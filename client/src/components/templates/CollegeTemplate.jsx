import { Mail, Phone } from "lucide-react";

const CollegeTemplate = ({ data, accentColor }) => {

    return (
        <div className="max-w-3xl mx-auto p-6 bg-white">

            {/* Header */}
            <h1 className="text-2xl font-bold">{data.personal_info?.full_name}</h1>
            <p className="text-sm text-gray-600">
                {data.personal_info?.email} | {data.personal_info?.phone}
            </p>

            {/* Objective */}
            <section className="mt-4">
                <h2 className="font-semibold" style={{ color: accentColor }}>
                    CAREER OBJECTIVE
                </h2>
                <p>{data.professional_summary}</p>
            </section>

            {/* Education */}
            <section className="mt-4">
                <h2 className="font-semibold" style={{ color: accentColor }}>
                    EDUCATION
                </h2>

                {data.education?.map((edu, i) => (
                    <p key={i}>{edu.degree} - {edu.institution}</p>
                ))}
            </section>

            {/* Projects */}
            <section className="mt-4">
                <h2 className="font-semibold" style={{ color: accentColor }}>
                    PROJECTS
                </h2>

                {data.project?.map((p, i) => (
                    <div key={i}>
                        <p className="font-medium">{p.name}</p>
                        <p className="text-sm">{p.description}</p>
                    </div>
                ))}
            </section>

            {/* Skills */}
            <section className="mt-4">
                <h2 className="font-semibold" style={{ color: accentColor }}>
                    SKILLS
                </h2>

                <p>{data.skills?.join(", ")}</p>
            </section>
        </div>
    );
};

export default CollegeTemplate;