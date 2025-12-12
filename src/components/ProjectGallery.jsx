import element from '../assets/Profile.png'

const ProjectGallery = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">

      {Array.from({ length: 6 }).map((_, index) => (
        <div 
          key={index} 
          className="bg-white rounded-lg shadow-md p-4 flex flex-col"
        >

          <div className="flex items-center mb-3">

            {/* Profile */}
            <img 
              src={element}
              alt="Profile"
              className="w-10 h-10 rounded-full mr-3"
            />

            {/* Text */}
            <div>
              <h4 className="font-bold text-gray-800 leading-tight">Budi Santoso</h4>
              <p className="text-xs text-gray-600 -mt-0.5">
                Mahasiswa Sistem Informasi
              </p>
            </div>
          </div>

          {/* Description */}
          <p className="text-sm text-gray-600">
            Antusias terhadap ilmu di luar kelas. Saya belajar banyak hal dari teman-teman dari jurusan lain.
          </p>

        </div>
      ))}

    </div>
  );
};

export default ProjectGallery;
