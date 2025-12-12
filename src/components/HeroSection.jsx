import logo from '../assets/Frame4.png'

const HeroSection = () => {
  return (
    <section className="py-12 px-6">
      <div className="container mx-auto">
        <div className="bg-white border-2 border-blue-300 rounded-lg p-6">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-2/3 mb-6 md:mb-0">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                RUANG EKSPRESI : Wadah kreatif & Kompetitif Mahasiswa
              </h1>

              <div className="flex flex-wrap gap-3 mt-4">
                {['Ideation','Creation','Collaboration','Guidance & Support'].map((tag,index)=>(
                  <span 
                    key={index}
                    className={`px-4 py-2 rounded-full text-sm font-medium ${
                      index===0 ? 'bg-yellow-100 text-yellow-800' :
                      index===1 ? 'bg-green-100 text-green-800' :
                      index===2 ? 'bg-blue-100 text-blue-800' :
                                   'bg-pink-100 text-pink-800'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="md:w-1/3">
              <img src={logo} 
                   className="rounded-lg w-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
