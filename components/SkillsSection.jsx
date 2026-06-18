import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function SkillsSection({ skills }) {
  if (!skills || skills.length === 0) return null;

  const grouped = skills.reduce((acc, skill) => {
    const cat = skill.category || 'Other';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(skill);
    return acc;
  }, {});

  return (
    <section id="skills" className="py-20 px-6 bg-slate-900">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-blue-500/20 text-blue-400 border-blue-500/30">
            Skills
          </Badge>
          <h2 className="text-4xl font-bold text-white">
            Teknologi yang Saya Kuasai
          </h2>
        </div>

        {/* Grid per kategori */}
        {Object.entries(grouped).map(([category, items]) => (
          <div key={category} className="mb-10">
            <h3 className="text-slate-400 text-sm font-semibold uppercase tracking-widest mb-4">
              {category}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {items.map((skill) => (
                <Card
                  key={skill.id}
                  className="bg-slate-800 border-slate-700 hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10"
                >
                  <CardContent className="p-4 flex flex-col items-center text-center">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center text-lg font-bold mb-3"
                      style={{ backgroundColor: skill.color + '33', color: skill.color }}
                    >
                      {skill.name?.charAt(0)}
                    </div>
                    <p className="text-white text-sm font-medium">{skill.name}</p>
                    <div className="w-full bg-slate-700 rounded-full h-1.5 mt-2">
                      <div
                        className="h-1.5 rounded-full transition-all duration-500"
                        style={{
                          width: `${skill.proficiency}%`,
                          backgroundColor: skill.color || '#3b82f6'
                        }}
                      />
                    </div>
                    <p className="text-slate-500 text-xs mt-1">{skill.proficiency}%</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ))}

      </div>
    </section>
  );
}