// src/components/ProjectShowcase.jsx
import ProjectGallery from "./ProjectGallery";
import logo from '../assets/Frame4.png'

const ProjectShowcase = () => {
  return (
    <section className="py-12 px-6 bg-gray-50">
      <div className="container mx-auto">

        {/* Title */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Showcase Student Projects</h2>
          <p className="text-gray-600 text-sm">
            Karya-karya inovatif yang telah dihasilkan oleh mahasiswa dalam program Ruang Ekspresi
          </p>
        </div>

        {/* Featured Project */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row items-center">

            {/* Thumbnail */}
            <div className="md:w-1/3 mb-4 md:mb-0">
              <img 
                src= {logo}
                alt="Creative Portfolio Platform" 
                className="rounded-lg w-full"
              />
            </div>

            {/* Content */}
            <div className="md:w-2/3 md:pl-6">
              <div className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full mb-3">
                UI/UX Design
              </div>

              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Creative Portfolio Platform
              </h3>

              <p className="text-gray-600 mb-4">
                Platform showcase karya mahasiswa dengan sistem rating dan feedback komunitas.
              </p>

              {/* Team */}
              <div className="mb-4">
                <div className="text-sm font-semibold text-gray-700 mb-2">Tim Pembuat:</div>

                <div className="space-y-1">
                  <div className="text-sm">• Budi Santoso - Frontend Developer</div>
                  <div className="text-sm">• Budi Santoso - Backend Developer</div>
                  <div className="text-sm">• Budi Santoso - UI/UX Designer</div>
                </div>
              </div>

              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                Live Demo
              </button>
            </div>

          </div>
        </div>

        {/* Project Gallery (DIPISAH KE FILE KHUSUS) */}
        <ProjectGallery />

      </div>
    </section>
  );
};

export default ProjectShowcase;
