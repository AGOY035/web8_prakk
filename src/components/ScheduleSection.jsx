const ScheduleSection = () => {
  return (
    <section className="py-12 px-6">
      <div className="container mx-auto">
        <h2 className="text-2xl font-bold text-center mb-2">Jadwal & Program Kegiatan</h2>
        <p className="text-center text-gray-600 text-sm mb-8">
          Program pembelajaran setiap hari Sabtu
        </p>

        {/* Jadwal Mingguan */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="text-blue-600 text-center font-semibold mb-6">
            Setiap Sabtu
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gradient-to-r from-yellow-100 to-green-100 p-4 rounded-lg">
              <div className="font-semibold mb-2">Sesi Pagi</div>
              <div className="text-lg font-bold">09.00 - 12.00 WIB</div>
              <p className="text-sm">Workshop, Career Talks, Extra Classes</p>
            </div>

            <div className="bg-gradient-to-r from-yellow-100 to-green-100 p-4 rounded-lg">
              <div className="font-semibold mb-2">Sesi Sore</div>
              <div className="text-lg font-bold">16.00 - 19.00 WIB</div>
              <p className="text-sm">Project Work & Mentoring</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScheduleSection;
