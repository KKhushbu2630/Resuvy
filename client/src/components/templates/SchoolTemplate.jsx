import React from "react";

const SchoolTemplate = ({ data }) => {
  return (
    <div className="p-6 text-sm text-gray-800">

      {/* PERSONAL INFO */}
      <div className="text-center border-b pb-4">
        <h1 className="text-2xl font-bold">
          {data.personal_info?.full_name || "Your Name"}
        </h1>

        <p className="text-gray-600 mt-1">
          {data.personal_info?.email} | {data.personal_info?.phone}
        </p>

        <p className="text-gray-500">
          {data.personal_info?.location}
        </p>
      </div>


      {/* SUMMARY */}
      <div className="mt-4">
        <h2 className="font-semibold text-lg border-b pb-1">
          Summary
        </h2>

        <p className="mt-2 text-gray-700">
          {data.professional_summary || "Write a short summary about yourself."}
        </p>
      </div>


      {/* EDUCATION */}
      <div className="mt-4">
        <h2 className="font-semibold text-lg border-b pb-1">
          Education
        </h2>

        <div className="mt-2 space-y-2">
          {data.education?.length > 0 ? (
            data.education.map((edu, i) => (
              <div key={i}>
                <p className="font-medium">
                  {edu.institution || "School Name"}
                </p>

                <p className="text-gray-600 text-sm">
                  {edu.degree || "Class"} | {edu.graduation_date || ""}
                </p>
              </div>
            ))
          ) : (
            <p className="text-gray-500">No education added</p>
          )}
        </div>
      </div>


      {/* SKILLS */}
      <div className="mt-4">
        <h2 className="font-semibold text-lg border-b pb-1">
          Skills
        </h2>

        <div className="mt-2 flex flex-wrap gap-2">
          {data.skills?.length > 0 ? (
            data.skills.map((skill, i) => (
              <span
                key={i}
                className="px-2 py-1 bg-blue-100 text-blue-600 rounded text-xs"
              >
                {skill}
              </span>
            ))
          ) : (
            <p className="text-gray-500">No skills added</p>
          )}
        </div>
      </div>

    </div>
  );
};

export default SchoolTemplate;