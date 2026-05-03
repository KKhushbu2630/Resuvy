import React from 'react'

// existing templates
import ClassicTemplate from './templates/ClassicTemplate'
import ModernTemplate from './templates/ModernTemplate'
import MinimalTemplate from './templates/MinimalTemplate'
import MinimalImageTemplate from './templates/MinimalImageTemplate'

// 🔥 NEW templates (MAKE SURE THESE FILES EXIST)
import SchoolTemplate from './templates/SchoolTemplate'
import CollegeTemplate from './templates/CollegeTemplate'
import TechTemplate from './templates/TechTemplate'
import NonTechTemplate from './templates/NonTech'

const ResumePreview = ({ data, template, accentColor, classes = "" }) => {

  const renderTemplate = () => {
    switch (template) {

      // 🔥 NEW CASES (THIS WAS MISSING)
      case "school":
        return <SchoolTemplate data={data} accentColor={accentColor} />

      case "college":
        return <CollegeTemplate data={data} accentColor={accentColor} />

      case "tech":
        return <TechTemplate data={data} accentColor={accentColor} />

      case "non-tech":
        return <NonTechTemplate data={data} accentColor={accentColor} />


      // existing ones
      case "modern":
        return <ModernTemplate data={data} accentColor={accentColor} />

      case "minimal":
        return <MinimalTemplate data={data} accentColor={accentColor} />

      case "minimal-image":
        return <MinimalImageTemplate data={data} accentColor={accentColor} />

      case "classic":
      default:
        return <ClassicTemplate data={data} accentColor={accentColor} />
    }
  }

  return (
    <div className='w-full bg-gray-100'>
      <div
        id="resume-preview"
        className={"border border-gray-200 print:shadow-none print:border-none " + classes}
      >
        {renderTemplate()}
      </div>

      <style jsx>{`
        @page {
          size: letter;
          margin: 0;
        }
        @media print {
          html, body {
            width: 8.5in;
            height: 11in;
            overflow: hidden;
          }
          body * {
            visibility: hidden;
          }
          #resume-preview, #resume-preview * {
            visibility: visible;
          }
          #resume-preview {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            height: auto;
            margin: 0;
            padding: 0;
            box-shadow: none !important;
            border: none !important;
          }
        }
      `}</style>
    </div>
  )
}

export default ResumePreview
