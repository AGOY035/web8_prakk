const PillarsSection = () => {
  const pillars = [
    { title: "Ideation", icon: "💡", color: "bg-yellow-100 text-yellow-800",
      description: "Mengembangkan ide kreatif melalui brainstorming." },
    { title: "Creation", icon: "🔧", color: "bg-green-100 text-green-800",
      description: "Mewujudkan ide dengan tools dan teknologi." },
    { title: "Collaboration", icon: "👥", color: "bg-blue-100 text-blue-800",
      description: "Kerjasama tim multidisiplin untuk solusi komprehensif." },
    { title: "Guidance & Support", icon: "🎓", color: "bg-pink-100 text-pink-800",
      description: "Bimbingan mentor dan akses resources pembelajaran." }
  ];

  return (
    <section className="py-12 px-6 bg-gray-50">
      <div className="container mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-800">Empat Pilar Ruang Ekspresi</h2>
          <p className="text-gray-600 text-sm">Pendekatan holistik pengembangan potensi mahasiswa</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {pillars.map((item,index)=>(
            <div key={index} className={`p-6 rounded-lg ${item.color}`}>
              <div className="text-3xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
              <p className="text-sm">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PillarsSection;
